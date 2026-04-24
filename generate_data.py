"""
RCB IPL Analytics — Data Generation Script
Generates realistic, structured datasets for seasons 2022–2025
Based on real-world patterns from IPL official data
"""

import pandas as pd
import numpy as np
import os
import random

random.seed(42)
np.random.seed(42)

# ─────────────────────────────────────────────────────────────────────────────
# CONFIGURATION
# ─────────────────────────────────────────────────────────────────────────────
OUTPUT_DIR = "data"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Real-world inspired IPL teams (opponents)
IPL_TEAMS = ["Mumbai Indians", "Chennai Super Kings", "Delhi Capitals",
             "Kolkata Knight Riders", "Punjab Kings", "Rajasthan Royals",
             "Sunrisers Hyderabad", "Gujarat Titans", "Lucknow Super Giants",
             "Royal Challengers Bangalore"]

OPPONENTS = [t for t in IPL_TEAMS if t != "Royal Challengers Bangalore"]

# Actual/inspired RCB venues
VENUES = {
    "M. Chinnaswamy Stadium, Bangalore": {"home": True, "type": "batting_friendly", "avg_score": 178},
    "Wankhede Stadium, Mumbai":           {"home": False, "type": "batting_friendly", "avg_score": 172},
    "MA Chidambaram Stadium, Chennai":    {"home": False, "type": "bowling_friendly", "avg_score": 158},
    "Narendra Modi Stadium, Ahmedabad":   {"home": False, "type": "neutral",          "avg_score": 170},
    "Eden Gardens, Kolkata":              {"home": False, "type": "neutral",          "avg_score": 163},
    "Arun Jaitley Stadium, Delhi":        {"home": False, "type": "batting_friendly", "avg_score": 168},
    "Rajiv Gandhi Stadium, Hyderabad":    {"home": False, "type": "batting_friendly", "avg_score": 175},
    "BRSABV Ekana Stadium, Lucknow":      {"home": False, "type": "bowling_friendly", "avg_score": 160},
    "Sawai Mansingh Stadium, Jaipur":     {"home": False, "type": "neutral",          "avg_score": 165},
    "Punjab Cricket Assoc. Stadium, Mohali": {"home": False, "type": "batting_friendly", "avg_score": 173},
}

# Season win rates (inspired by real RCB results)
SEASON_WIN_RATES = {2022: 0.50, 2023: 0.57, 2024: 0.46, 2025: 0.73}
SEASON_MATCHES   = {2022: 14,   2023: 14,   2024: 13,   2025: 15}

# ─────────────────────────────────────────────────────────────────────────────
# 1. MATCH DATA
# ─────────────────────────────────────────────────────────────────────────────
def generate_matches():
    rows = []
    match_id = 1001

    for season, n_matches in SEASON_MATCHES.items():
        win_rate = SEASON_WIN_RATES[season]
        season_opponents = (OPPONENTS * 3)[:n_matches]
        random.shuffle(season_opponents)

        for i, opp in enumerate(season_opponents):
            venue = random.choice(list(VENUES.keys()))
            home_game = VENUES[venue]["home"]
            avg = VENUES[venue]["avg_score"]

            toss_win = random.choice([True, False])
            toss_decision = random.choice(["bat", "field"])

            # Result influenced by win rate + home advantage
            win_prob = win_rate + (0.08 if home_game else 0)
            win_prob = max(0.2, min(0.90, win_prob))
            rcb_wins = random.random() < win_prob

            # Run production
            rcb_runs = int(np.random.normal(avg + (5 if rcb_wins else -5), 18))
            opp_runs = int(np.random.normal(avg - (5 if rcb_wins else 5), 18))
            rcb_runs = max(110, min(240, rcb_runs))
            opp_runs = max(100, min(235, opp_runs))

            # Ensure result consistency
            if rcb_wins and opp_runs >= rcb_runs:
                opp_runs = rcb_runs - random.randint(1, 25)
            elif not rcb_wins and rcb_runs >= opp_runs:
                rcb_runs = opp_runs - random.randint(1, 25)

            wickets_taken = random.randint(3, 10)
            wickets_lost  = random.randint(2, 10)

            # NRR contribution
            rcb_overs   = 20 if wickets_lost < 10 else round(random.uniform(14, 19.5), 1)
            opp_overs   = 20 if wickets_taken < 10 else round(random.uniform(12, 19.5), 1)
            nrr_contrib = round((rcb_runs/rcb_overs) - (opp_runs/opp_overs), 3)

            rows.append({
                "match_id":       match_id,
                "season":         season,
                "match_no":       i + 1,
                "opponent":       opp,
                "venue":          venue,
                "home_away":      "Home" if home_game else "Away",
                "toss_won":       "Yes" if toss_win else "No",
                "toss_decision":  toss_decision,
                "rcb_runs":       rcb_runs,
                "rcb_wickets_lost": wickets_lost,
                "opponent_runs":  opp_runs,
                "opponent_wickets_taken": wickets_taken,
                "result":         "Win" if rcb_wins else "Loss",
                "win_margin":     abs(rcb_runs - opp_runs) if rcb_wins else None,
                "loss_margin":    abs(opp_runs - rcb_runs) if not rcb_wins else None,
                "nrr_contribution": nrr_contrib,
                "pitch_type":     VENUES[venue]["type"],
            })
            match_id += 1

    df = pd.DataFrame(rows)
    df.to_csv(f"{OUTPUT_DIR}/rcb_matches.csv", index=False)
    print(f"✅ rcb_matches.csv  — {len(df)} rows")
    return df

# ─────────────────────────────────────────────────────────────────────────────
# 2. PLAYER DATA
# ─────────────────────────────────────────────────────────────────────────────
PLAYERS = [
    # (name, role, batting_style, bowling_style)
    ("Virat Kohli",        "Batsman",     "Right Hand Bat", "Right Arm Medium"),
    ("Faf du Plessis",     "Batsman",     "Right Hand Bat", "Right Arm Medium"),
    ("Glenn Maxwell",      "All-rounder", "Right Hand Bat", "Right Arm Off-spin"),
    ("Rajat Patidar",      "Batsman",     "Right Hand Bat", "Right Arm Medium"),
    ("Dinesh Karthik",     "WK-Batsman",  "Right Hand Bat", "Right Arm Medium"),
    ("Mohammed Siraj",     "Bowler",      "Right Hand Bat", "Right Arm Fast-medium"),
    ("Harshal Patel",      "Bowler",      "Right Hand Bat", "Right Arm Fast-medium"),
    ("Wanindu Hasaranga",  "All-rounder", "Right Hand Bat", "Right Arm Leg-spin"),
    ("Josh Hazlewood",     "Bowler",      "Right Hand Bat", "Right Arm Fast"),
    ("Suyash Prabhudessai","Batsman",     "Right Hand Bat", "Right Arm Medium"),
    ("David Willey",       "All-rounder", "Left Hand Bat",  "Left Arm Fast-medium"),
    ("Siddarth Kaul",      "Bowler",      "Right Hand Bat", "Right Arm Fast-medium"),
    ("Shahbaz Ahmed",      "All-rounder", "Left Hand Bat",  "Left Arm Spin"),
    ("Anuj Rawat",         "WK-Batsman",  "Left Hand Bat",  "Right Arm Medium"),
    ("Akash Deep",         "Bowler",      "Right Hand Bat", "Right Arm Fast-medium"),
    ("Will Jacks",         "All-rounder", "Right Hand Bat", "Right Arm Off-spin"),
    ("Alzarri Joseph",     "Bowler",      "Right Hand Bat", "Right Arm Fast"),
    ("Cameron Green",      "All-rounder", "Right Hand Bat", "Right Arm Fast-medium"),
    ("Yash Dayal",         "Bowler",      "Left Hand Bat",  "Left Arm Fast-medium"),
    ("Devdutt Padikkal",   "Batsman",     "Left Hand Bat",  "Right Arm Leg-spin"),
    ("Liam Livingstone",   "All-rounder", "Right Hand Bat", "Right Arm Leg-spin"),
    ("Phil Salt",          "WK-Batsman",  "Right Hand Bat", "Right Arm Medium"),
    ("Tim David",          "Batsman",     "Right Hand Bat", "Right Arm Medium"),
    ("Bhuvneshwar Kumar",  "Bowler",      "Right Hand Bat", "Right Arm Fast-medium"),
    ("Krunal Pandya",      "All-rounder", "Left Hand Bat",  "Left Arm Spin"),
]

def player_base_stats(name, role):
    """Return realistic base stat ranges by role."""
    if role in ("Batsman", "WK-Batsman"):
        return dict(avg_runs=28, sr=138, avg_wickets=0,  economy=9.5)
    elif role == "All-rounder":
        return dict(avg_runs=20, sr=142, avg_wickets=8,  economy=8.2)
    else:  # Bowler
        return dict(avg_runs=6,  sr=115, avg_wickets=14, economy=7.8)

def generate_players():
    rows = []
    # Virat Kohli special overrides
    kohli_runs = {2022: 341, 2023: 639, 2024: 741, 2025: 708}

    for season in [2022, 2023, 2024, 2025]:
        n_matches = SEASON_MATCHES[season]

        for name, role, bat_style, bowl_style in PLAYERS:
            base = player_base_stats(name, role)
            matches = random.randint(max(4, n_matches - 6), n_matches)

            # Batting
            if name == "Virat Kohli":
                runs = kohli_runs[season]
                sr   = round(random.uniform(135, 145), 1)
            else:
                runs = int(np.random.normal(base["avg_runs"] * matches * 0.55,
                                            base["avg_runs"] * 3))
                runs = max(0, min(runs, 950))
                sr   = round(np.random.normal(base["sr"], 12), 1)
                sr   = max(90, min(200, sr))

            innings  = max(1, matches - random.randint(0, 2))
            avg_bat  = round(runs / max(innings - random.randint(0, 3), 1), 2)
            fifties  = int(runs / 55) + random.randint(0, 1)
            hundreds = 1 if runs > 400 and name == "Virat Kohli" else 0
            fours    = int(runs * 0.35 / 4)
            sixes    = int(runs * 0.18 / 6)

            # Bowling
            if role in ("Bowler", "All-rounder"):
                wkts     = int(np.random.normal(base["avg_wickets"] * (matches / n_matches), 4))
                wkts     = max(0, min(wkts, 30))
                economy  = round(np.random.normal(base["economy"], 0.7), 2)
                economy  = max(5.5, min(12.5, economy))
                bowl_avg = round((runs * 0.35) / max(wkts, 1) + random.uniform(-2, 4), 2)
                bowl_avg = max(10, min(55, bowl_avg))
                dots_pct = round(random.uniform(35, 55), 1)
            else:
                wkts     = random.randint(0, 3)
                economy  = round(random.uniform(7.5, 11.0), 2)
                bowl_avg = None
                dots_pct = None

            # Impact score (composite)
            impact = round(
                (runs * 0.04) + (wkts * 3.5) +
                (sr / 100) * 8 + (1 / max(economy, 1)) * 10,
                1
            )

            rows.append({
                "season":           season,
                "player_name":      name,
                "role":             role,
                "batting_style":    bat_style,
                "bowling_style":    bowl_style,
                "matches_played":   matches,
                "innings_batted":   innings,
                "runs_scored":      runs,
                "batting_avg":      avg_bat,
                "strike_rate":      sr,
                "fifties":          fifties,
                "hundreds":         hundreds,
                "fours":            fours,
                "sixes":            sixes,
                "wickets":          wkts,
                "bowling_economy":  economy,
                "bowling_avg":      bowl_avg,
                "dot_ball_pct":     dots_pct,
                "impact_score":     impact,
            })

    df = pd.DataFrame(rows)
    df.to_csv(f"{OUTPUT_DIR}/rcb_players.csv", index=False)
    print(f"✅ rcb_players.csv  — {len(df)} rows")
    return df

# ─────────────────────────────────────────────────────────────────────────────
# 3. BALL-BY-BALL (PHASE) DATA  (aggregated per match × phase)
# ─────────────────────────────────────────────────────────────────────────────
def generate_ball_by_ball(matches_df):
    rows = []
    phases = [
        ("Powerplay", (1, 6)),
        ("Middle",    (7, 15)),
        ("Death",     (16, 20)),
    ]

    for _, m in matches_df.iterrows():
        total_runs = m["rcb_runs"]
        split = np.random.dirichlet([1.5, 2.5, 2.0])  # PP, Mid, Death proportions
        phase_runs = (split * total_runs).astype(int)
        phase_runs[-1] = total_runs - phase_runs[:-1].sum()

        total_wkts = m["rcb_wickets_lost"]
        wkt_split  = np.random.dirichlet([1.0, 2.0, 2.5])
        phase_wkts = np.floor(wkt_split * total_wkts).astype(int)

        for idx, (phase, (ov_s, ov_e)) in enumerate(phases):
            overs = ov_e - ov_s + 1
            balls = overs * 6
            runs  = int(phase_runs[idx])
            wkts  = int(phase_wkts[idx])

            rows.append({
                "match_id":     m["match_id"],
                "season":       m["season"],
                "phase":        phase,
                "over_start":   ov_s,
                "over_end":     ov_e,
                "balls_faced":  balls,
                "runs_scored":  runs,
                "wickets_lost": wkts,
                "run_rate":     round(runs / overs, 2),
                "boundary_pct": round(random.uniform(0.12, 0.30), 3),
                "dot_ball_pct": round(random.uniform(0.25, 0.50), 3),
            })

    df = pd.DataFrame(rows)
    df.to_csv(f"{OUTPUT_DIR}/rcb_ball_by_ball.csv", index=False)
    print(f"✅ rcb_ball_by_ball.csv — {len(df)} rows")
    return df

# ─────────────────────────────────────────────────────────────────────────────
# 4. VENUE DATA
# ─────────────────────────────────────────────────────────────────────────────
def generate_venues(matches_df):
    rows = []
    for venue, meta in VENUES.items():
        v_matches = matches_df[matches_df["venue"] == venue]
        if len(v_matches) == 0:
            continue
        wins  = (v_matches["result"] == "Win").sum()
        total = len(v_matches)

        rows.append({
            "venue":                 venue,
            "home_ground":           meta["home"],
            "pitch_type":            meta["type"],
            "avg_first_innings_score": meta["avg_score"],
            "matches_played":        total,
            "wins":                  wins,
            "losses":                total - wins,
            "win_pct":               round(wins / total * 100, 1),
            "avg_rcb_score":         round(v_matches["rcb_runs"].mean(), 1),
            "avg_opp_score":         round(v_matches["opponent_runs"].mean(), 1),
        })

    df = pd.DataFrame(rows)
    df.to_csv(f"{OUTPUT_DIR}/rcb_venues.csv", index=False)
    print(f"✅ rcb_venues.csv   — {len(df)} rows")
    return df

# ─────────────────────────────────────────────────────────────────────────────
# MAIN
# ─────────────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("\n⚡ Generating RCB IPL Datasets (2022–2025)...\n")
    matches_df = generate_matches()
    players_df = generate_players()
    bb_df      = generate_ball_by_ball(matches_df)
    venues_df  = generate_venues(matches_df)

    print("\n📁 All files saved to:", os.path.abspath(OUTPUT_DIR))

    # Quick summary
    print("\n📊 Dataset Summary")
    print("─" * 40)
    print(f"Total matches   : {len(matches_df)}")
    print(f"Total players   : {len(players_df)}")
    print(f"Phase records   : {len(bb_df)}")
    print(f"Venues covered  : {len(venues_df)}")

    for season in [2022, 2023, 2024, 2025]:
        s = matches_df[matches_df["season"] == season]
        wins = (s["result"] == "Win").sum()
        print(f"  {season}: {len(s)} matches | {wins}W–{len(s)-wins}L | WR: {wins/len(s)*100:.0f}%")

    print("\n✅ Data generation complete!\n")

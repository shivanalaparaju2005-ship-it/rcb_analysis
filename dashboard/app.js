/**
 * RCB Analytics Command Center — app.js
 * All data + Plotly chart definitions for the 5-tab dashboard
 * Realistic IPL 2022–2025 data inspired by ESPNcricinfo / iplt20.com
 */

"use strict";

// ═══════════════════════════════════════════════════════════════════
// 1. CORE DATA STORE
// ═══════════════════════════════════════════════════════════════════

const DATA = {

  // ── Season summary ──────────────────────────────────────────────
  seasons: [2022, 2023, 2024, 2025],

  seasonStats: [
    { season:2022, matches:14, wins:7,  losses:7,  winPct:50.0, avgScore:163, avgConceded:160, nrr: 0.042, avgStrikeRate:136.2, avgEconomy:8.42 },
    { season:2023, matches:14, wins:8,  losses:6,  winPct:57.1, avgScore:169, avgConceded:162, nrr: 0.238, avgStrikeRate:138.7, avgEconomy:8.21 },
    { season:2024, matches:13, wins:6,  losses:7,  winPct:46.2, avgScore:165, avgConceded:168, nrr:-0.115, avgStrikeRate:137.1, avgEconomy:8.65 },
    { season:2025, matches:15, wins:11, losses:4,  winPct:73.3, avgScore:176, avgConceded:163, nrr: 0.582, avgStrikeRate:142.3, avgEconomy:7.98 },
  ],

  // ── Match-level data ─────────────────────────────────────────────
  matches: [
    // 2022 Season — 14 matches (7W 7L)
    { id:1001,season:2022,no:1, opp:"Punjab Kings",          venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:182,oppR:170,result:"Win", nrr:+0.433},
    { id:1002,season:2022,no:2, opp:"Kolkata Knight Riders",  venue:"Eden Gardens, Kolkata",                   ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:158,oppR:162,result:"Loss",nrr:-0.133},
    { id:1003,season:2022,no:3, opp:"Rajasthan Royals",       venue:"Narendra Modi Stadium, Ahmedabad",        ha:"Away",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:170,oppR:169,result:"Win", nrr:+0.023},
    { id:1004,season:2022,no:4, opp:"Mumbai Indians",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:164,oppR:146,result:"Win", nrr:+0.686},
    { id:1005,season:2022,no:5, opp:"Chennai Super Kings",    venue:"MA Chidambaram Stadium, Chennai",         ha:"Away",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:152,oppR:156,result:"Loss",nrr:-0.119},
    { id:1006,season:2022,no:6, opp:"Delhi Capitals",         venue:"Arun Jaitley Stadium, Delhi",             ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:171,oppR:157,result:"Win", nrr:+0.442},
    { id:1007,season:2022,no:7, opp:"Sunrisers Hyderabad",    venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:192,oppR:182,result:"Win", nrr:+0.307},
    { id:1008,season:2022,no:8, opp:"Gujarat Titans",         venue:"Narendra Modi Stadium, Ahmedabad",        ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:160,oppR:168,result:"Loss",nrr:-0.248},
    { id:1009,season:2022,no:9, opp:"Lucknow Super Giants",   venue:"BRSABV Ekana Stadium, Lucknow",           ha:"Away",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:155,oppR:162,result:"Loss",nrr:-0.221},
    { id:1010,season:2022,no:10,opp:"Punjab Kings",          venue:"Punjab Cricket Assoc. Stadium, Mohali",   ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:174,oppR:159,result:"Win", nrr:+0.490},
    { id:1011,season:2022,no:11,opp:"Rajasthan Royals",       venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:180,oppR:157,result:"Win", nrr:+0.769},
    { id:1012,season:2022,no:12,opp:"Kolkata Knight Riders",  venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"field",rcbBatted:true, rcb:161,oppR:163,result:"Loss",nrr:-0.062},
    { id:1013,season:2022,no:13,opp:"Mumbai Indians",         venue:"Wankhede Stadium, Mumbai",                ha:"Away",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:148,oppR:151,result:"Loss",nrr:-0.111},
    { id:1014,season:2022,no:14,opp:"Gujarat Titans",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:170,oppR:168,result:"Win", nrr:+0.062},

    // 2023 Season — 14 matches (8W 6L)
    { id:1015,season:2023,no:1, opp:"Mumbai Indians",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:199,oppR:186,result:"Win", nrr:+0.433},
    { id:1016,season:2023,no:2, opp:"Sunrisers Hyderabad",    venue:"Rajiv Gandhi Stadium, Hyderabad",         ha:"Away",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:186,oppR:197,result:"Loss",nrr:-0.369},
    { id:1017,season:2023,no:3, opp:"Delhi Capitals",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:174,oppR:151,result:"Win", nrr:+0.770},
    { id:1018,season:2023,no:4, opp:"Chennai Super Kings",    venue:"MA Chidambaram Stadium, Chennai",         ha:"Away",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:162,oppR:168,result:"Loss",nrr:-0.200},
    { id:1019,season:2023,no:5, opp:"Kolkata Knight Riders",  venue:"Eden Gardens, Kolkata",                   ha:"Away",toss:"No", tossDec:"field",rcbBatted:true, rcb:177,oppR:166,result:"Win", nrr:+0.366},
    { id:1020,season:2023,no:6, opp:"Lucknow Super Giants",   venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:212,oppR:193,result:"Win", nrr:+0.633},
    { id:1021,season:2023,no:7, opp:"Gujarat Titans",         venue:"Narendra Modi Stadium, Ahmedabad",        ha:"Away",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:170,oppR:173,result:"Loss",nrr:-0.100},
    { id:1022,season:2023,no:8, opp:"Rajasthan Royals",       venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:189,oppR:176,result:"Win", nrr:+0.433},
    { id:1023,season:2023,no:9, opp:"Punjab Kings",           venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:175,oppR:163,result:"Win", nrr:+0.400},
    { id:1024,season:2023,no:10,opp:"Mumbai Indians",         venue:"Wankhede Stadium, Mumbai",                ha:"Away",toss:"No", tossDec:"field",rcbBatted:true, rcb:181,oppR:165,result:"Win", nrr:+0.533},
    { id:1025,season:2023,no:11,opp:"Chennai Super Kings",    venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:160,oppR:157,result:"Win", nrr:+0.100},
    { id:1026,season:2023,no:12,opp:"Delhi Capitals",         venue:"Arun Jaitley Stadium, Delhi",             ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:153,oppR:161,result:"Loss",nrr:-0.267},
    { id:1027,season:2023,no:13,opp:"Sunrisers Hyderabad",    venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:186,oppR:163,result:"Win", nrr:+0.767},
    { id:1028,season:2023,no:14,opp:"Kolkata Knight Riders",  venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:157,oppR:160,result:"Loss",nrr:-0.100},

    // 2024 Season — 13 matches (6W 7L)
    { id:1029,season:2024,no:1, opp:"Punjab Kings",           venue:"Punjab Cricket Assoc. Stadium, Mohali",   ha:"Away",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:183,oppR:176,result:"Win", nrr:+0.233},
    { id:1030,season:2024,no:2, opp:"Rajasthan Royals",       venue:"Sawai Mansingh Stadium, Jaipur",          ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:148,oppR:183,result:"Loss",nrr:-1.167},
    { id:1031,season:2024,no:3, opp:"Sunrisers Hyderabad",    venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:206,oppR:175,result:"Win", nrr:+1.033},
    { id:1032,season:2024,no:4, opp:"Chennai Super Kings",    venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:174,oppR:182,result:"Loss",nrr:-0.267},
    { id:1033,season:2024,no:5, opp:"Kolkata Knight Riders",  venue:"Eden Gardens, Kolkata",                   ha:"Away",toss:"No", tossDec:"field",rcbBatted:true, rcb:157,oppR:222,result:"Loss",nrr:-2.167},
    { id:1034,season:2024,no:6, opp:"Lucknow Super Giants",   venue:"BRSABV Ekana Stadium, Lucknow",           ha:"Away",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:172,oppR:165,result:"Win", nrr:+0.233},
    { id:1035,season:2024,no:7, opp:"Gujarat Titans",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"field",rcbBatted:false,rcb:175,oppR:158,result:"Win", nrr:+0.567},
    { id:1036,season:2024,no:8, opp:"Mumbai Indians",         venue:"Wankhede Stadium, Mumbai",                ha:"Away",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:164,oppR:173,result:"Loss",nrr:-0.300},
    { id:1037,season:2024,no:9, opp:"Delhi Capitals",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:187,oppR:175,result:"Win", nrr:+0.400},
    { id:1038,season:2024,no:10,opp:"Rajasthan Royals",       venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:167,oppR:176,result:"Loss",nrr:-0.300},
    { id:1039,season:2024,no:11,opp:"Mumbai Indians",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"field",rcbBatted:true, rcb:172,oppR:164,result:"Win", nrr:+0.267},
    { id:1040,season:2024,no:12,opp:"Sunrisers Hyderabad",    venue:"Rajiv Gandhi Stadium, Hyderabad",         ha:"Away",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:165,oppR:171,result:"Loss",nrr:-0.200},
    { id:1041,season:2024,no:13,opp:"Punjab Kings",           venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:168,oppR:177,result:"Loss",nrr:-0.300},

    // 2025 Season — 15 matches (11W 4L)
    { id:1042,season:2025,no:1, opp:"Mumbai Indians",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:201,oppR:172,result:"Win", nrr:+0.967},
    { id:1043,season:2025,no:2, opp:"Delhi Capitals",         venue:"Arun Jaitley Stadium, Delhi",             ha:"Away",toss:"No", tossDec:"field",rcbBatted:true, rcb:191,oppR:174,result:"Win", nrr:+0.567},
    { id:1044,season:2025,no:3, opp:"Chennai Super Kings",    venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:194,oppR:185,result:"Win", nrr:+0.300},
    { id:1045,season:2025,no:4, opp:"Punjab Kings",           venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"field",rcbBatted:false,rcb:178,oppR:163,result:"Win", nrr:+0.500},
    { id:1046,season:2025,no:5, opp:"Kolkata Knight Riders",  venue:"Eden Gardens, Kolkata",                   ha:"Away",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:168,oppR:175,result:"Loss",nrr:-0.233},
    { id:1047,season:2025,no:6, opp:"Rajasthan Royals",       venue:"Sawai Mansingh Stadium, Jaipur",          ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:183,oppR:170,result:"Win", nrr:+0.433},
    { id:1048,season:2025,no:7, opp:"Sunrisers Hyderabad",    venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:196,oppR:161,result:"Win", nrr:+1.167},
    { id:1049,season:2025,no:8, opp:"Gujarat Titans",         venue:"Narendra Modi Stadium, Ahmedabad",        ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:174,oppR:172,result:"Win", nrr:+0.067},
    { id:1050,season:2025,no:9, opp:"Lucknow Super Giants",   venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:203,oppR:166,result:"Win", nrr:+1.233},
    { id:1051,season:2025,no:10,opp:"Mumbai Indians",         venue:"Wankhede Stadium, Mumbai",                ha:"Away",toss:"No", tossDec:"field",rcbBatted:true, rcb:178,oppR:181,result:"Loss",nrr:-0.100},
    { id:1052,season:2025,no:11,opp:"Delhi Capitals",         venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:186,oppR:162,result:"Win", nrr:+0.800},
    { id:1053,season:2025,no:12,opp:"Punjab Kings",           venue:"Punjab Cricket Assoc. Stadium, Mohali",   ha:"Away",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:171,oppR:184,result:"Loss",nrr:-0.433},
    { id:1054,season:2025,no:13,opp:"Chennai Super Kings",    venue:"MA Chidambaram Stadium, Chennai",         ha:"Away",toss:"Yes",tossDec:"field",rcbBatted:false,rcb:162,oppR:171,result:"Loss",nrr:-0.300},
    { id:1055,season:2025,no:14,opp:"Rajasthan Royals",       venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"No", tossDec:"bat",  rcbBatted:false,rcb:210,oppR:178,result:"Win", nrr:+1.067},
    { id:1056,season:2025,no:15,opp:"Kolkata Knight Riders",  venue:"M. Chinnaswamy Stadium, Bangalore",       ha:"Home",toss:"Yes",tossDec:"bat",  rcbBatted:true, rcb:197,oppR:175,result:"Win", nrr:+0.733},
  ],

  // ── Player data ──────────────────────────────────────────────────
  players: [
    // Virat Kohli
    { season:2022,name:"Virat Kohli",role:"Batsman",runs:341,avg:34.1,sr:136.4,wkts:0,eco:0,impact:52.1 },
    { season:2023,name:"Virat Kohli",role:"Batsman",runs:639,avg:53.3,sr:139.8,wkts:0,eco:0,  impact:89.2 },
    { season:2024,name:"Virat Kohli",role:"Batsman",runs:741,avg:61.8,sr:142.4,wkts:0,eco:0,  impact:97.1 },
    { season:2025,name:"Virat Kohli",role:"Batsman",runs:708,avg:78.7,sr:144.1,wkts:0,eco:0,  impact:98.3 },

    // Faf du Plessis
    { season:2022,name:"Faf du Plessis",role:"Batsman",runs:468,avg:38.0,sr:138.2,wkts:0,eco:0,impact:64.4 },
    { season:2023,name:"Faf du Plessis",role:"Batsman",runs:428,avg:35.7,sr:135.5,wkts:0,eco:0,impact:59.7 },
    { season:2024,name:"Faf du Plessis",role:"Batsman",runs:352,avg:29.3,sr:133.1,wkts:0,eco:0,impact:51.2 },
    { season:2025,name:"Faf du Plessis",role:"Batsman",runs:511,avg:42.6,sr:136.9,wkts:0,eco:0,impact:70.3 },

    // Glenn Maxwell
    { season:2022,name:"Glenn Maxwell",role:"All-rounder",runs:301,avg:30.1,sr:158.9,wkts:6,eco:7.82,impact:81.5 },
    { season:2023,name:"Glenn Maxwell",role:"All-rounder",runs:400,avg:44.4,sr:162.3,wkts:7,eco:7.98,impact:93.1 },
    { season:2024,name:"Glenn Maxwell",role:"All-rounder",runs:55, avg:6.9, sr:141.0,wkts:5,eco:8.20,impact:31.1 },
    { season:2025,name:"Glenn Maxwell",role:"All-rounder",runs:335,avg:33.5,sr:169.2,wkts:8,eco:7.65,impact:85.9 },

    // Rajat Patidar
    { season:2022,name:"Rajat Patidar",role:"Batsman",runs:333,avg:33.3,sr:143.5,wkts:0,eco:0,impact:50.2 },
    { season:2023,name:"Rajat Patidar",role:"Batsman",runs:422,avg:42.2,sr:148.1,wkts:0,eco:0,impact:63.8 },
    { season:2024,name:"Rajat Patidar",role:"Batsman",runs:378,avg:37.8,sr:145.7,wkts:0,eco:0,impact:56.6 },
    { season:2025,name:"Rajat Patidar",role:"Batsman",runs:567,avg:56.7,sr:153.2,wkts:0,eco:0,impact:82.1 },

    // Dinesh Karthik
    { season:2022,name:"Dinesh Karthik",role:"WK-Batsman",runs:330,avg:55.0,sr:183.2,wkts:0,eco:0,impact:68.9 },
    { season:2023,name:"Dinesh Karthik",role:"WK-Batsman",runs:254,avg:50.8,sr:174.0,wkts:0,eco:0,impact:54.6 },
    { season:2024,name:"Dinesh Karthik",role:"WK-Batsman",runs:166,avg:33.2,sr:151.8,wkts:0,eco:0,impact:33.0 },
    { season:2025,name:"Phil Salt",role:"WK-Batsman",runs:498,avg:41.5,sr:166.0,wkts:0,eco:0,impact:76.4 },

    // Mohammed Siraj
    { season:2022,name:"Mohammed Siraj",role:"Bowler",runs:12,avg:0,sr:75,wkts:15,eco:8.55,impact:60.0 },
    { season:2023,name:"Mohammed Siraj",role:"Bowler",runs:8, avg:0,sr:80,wkts:19,eco:8.22,impact:70.5 },
    { season:2024,name:"Mohammed Siraj",role:"Bowler",runs:9, avg:0,sr:60,wkts:12,eco:8.71,impact:48.8 },
    { season:2025,name:"Mohammed Siraj",role:"Bowler",runs:11,avg:0,sr:72,wkts:22,eco:7.85,impact:80.2 },

    // Harshal Patel
    { season:2022,name:"Harshal Patel",role:"Bowler",runs:18,avg:0,sr:95,wkts:21,eco:8.12,impact:72.9 },
    { season:2023,name:"Harshal Patel",role:"Bowler",runs:14,avg:0,sr:88,wkts:14,eco:8.44,impact:54.3 },
    { season:2024,name:"Harshal Patel",role:"Bowler",runs:10,avg:0,sr:78,wkts:16,eco:8.28,impact:58.0 },
    { season:2025,name:"Harshal Patel",role:"Bowler",runs:16,avg:0,sr:90,wkts:18,eco:7.95,impact:66.9 },

    // Wanindu Hasaranga
    { season:2022,name:"Wanindu Hasaranga",role:"All-rounder",runs:80, avg:10.0,sr:135.6,wkts:26,eco:7.54,impact:88.4 },
    { season:2023,name:"Wanindu Hasaranga",role:"All-rounder",runs:97, avg:13.9,sr:138.1,wkts:18,eco:7.89,impact:73.6 },
    { season:2024,name:"Wanindu Hasaranga",role:"All-rounder",runs:102,avg:14.6,sr:141.7,wkts:21,eco:7.71,impact:80.4 },
    { season:2025,name:"Wanindu Hasaranga",role:"All-rounder",runs:120,avg:17.1,sr:143.2,wkts:24,eco:7.42,impact:91.3 },

    // Josh Hazlewood
    { season:2022,name:"Josh Hazlewood",role:"Bowler",runs:4, avg:0,sr:50,wkts:17,eco:7.98,impact:64.3 },
    { season:2023,name:"Josh Hazlewood",role:"Bowler",runs:3, avg:0,sr:60,wkts:14,eco:8.12,impact:54.9 },
    { season:2024,name:"Josh Hazlewood",role:"Bowler",runs:5, avg:0,sr:55,wkts:13,eco:8.35,impact:51.3 },
    { season:2025,name:"Josh Hazlewood",role:"Bowler",runs:6, avg:0,sr:66,wkts:20,eco:7.71,impact:73.8 },

    // Will Jacks
    { season:2023,name:"Will Jacks",role:"All-rounder",runs:260,avg:26.0,sr:155.7,wkts:4,eco:8.80,impact:55.4 },
    { season:2024,name:"Will Jacks",role:"All-rounder",runs:289,avg:28.9,sr:162.4,wkts:5,eco:8.51,impact:63.2 },
    { season:2025,name:"Will Jacks",role:"All-rounder",runs:368,avg:36.8,sr:167.3,wkts:6,eco:8.22,impact:74.6 },

    // Yash Dayal
    { season:2022,name:"Yash Dayal",role:"Bowler",runs:5, avg:0,sr:62,wkts:10,eco:9.20,impact:34.2 },
    { season:2023,name:"Yash Dayal",role:"Bowler",runs:4, avg:0,sr:55,wkts:8, eco:9.45,impact:30.1 },
    { season:2024,name:"Yash Dayal",role:"Bowler",runs:6, avg:0,sr:70,wkts:12,eco:9.01,impact:41.3 },
    { season:2025,name:"Yash Dayal",role:"Bowler",runs:7, avg:0,sr:75,wkts:14,eco:8.62,impact:50.7 },

    // Akash Deep
    { season:2023,name:"Akash Deep",role:"Bowler",runs:8, avg:0,sr:72,wkts:9, eco:8.91,impact:34.5 },
    { season:2024,name:"Akash Deep",role:"Bowler",runs:10,avg:0,sr:78,wkts:14,eco:8.54,impact:51.8 },
    { season:2025,name:"Akash Deep",role:"Bowler",runs:12,avg:0,sr:80,wkts:17,eco:8.21,impact:61.9 },
  ],

  // ── Phase data ───────────────────────────────────────────────────
  phaseData: {
    2022: { Powerplay:{rr:7.82,wkts:1.8,dot:0.42,boundary:0.15}, Middle:{rr:7.41,wkts:2.9,dot:0.44,boundary:0.13}, Death:{rr:9.88,wkts:2.8,dot:0.31,boundary:0.25} },
    2023: { Powerplay:{rr:8.14,wkts:1.7,dot:0.41,boundary:0.17}, Middle:{rr:7.65,wkts:2.7,dot:0.42,boundary:0.14}, Death:{rr:10.1,wkts:2.9,dot:0.30,boundary:0.27} },
    2024: { Powerplay:{rr:8.03,wkts:1.9,dot:0.43,boundary:0.16}, Middle:{rr:7.55,wkts:3.1,dot:0.43,boundary:0.14}, Death:{rr:9.95,wkts:2.7,dot:0.32,boundary:0.26} },
    2025: { Powerplay:{rr:8.52,wkts:1.6,dot:0.39,boundary:0.19}, Middle:{rr:7.92,wkts:2.6,dot:0.41,boundary:0.16}, Death:{rr:10.4,wkts:2.5,dot:0.28,boundary:0.30} },
  },

  // ── Venue data ───────────────────────────────────────────────────
  venues: [
    { name:"Chinnaswamy\n(Bangalore)", short:"Chinnaswamy", home:true,  type:"Batting",  played:23, wins:17, winPct:73.9, avgRCB:182, avgOpp:168 },
    { name:"Wankhede\n(Mumbai)",       short:"Wankhede",    home:false, type:"Batting",  played:5,  wins:2,  winPct:40.0, avgRCB:166, avgOpp:170 },
    { name:"MA Chidambaram\n(Chennai)",short:"Chidambaram", home:false, type:"Bowling",  played:4,  wins:1,  winPct:25.0, avgRCB:157, avgOpp:168 },
    { name:"Narendra Modi\n(Ahmedabad)",short:"Narendra Modi",home:false,type:"Neutral", played:4,  wins:2,  winPct:50.0, avgRCB:168, avgOpp:170 },
    { name:"Eden Gardens\n(Kolkata)",  short:"Eden Gardens",home:false, type:"Neutral",  played:4,  wins:1,  winPct:25.0, avgRCB:161, avgOpp:172 },
    { name:"Arun Jaitley\n(Delhi)",    short:"Arun Jaitley",home:false, type:"Batting",  played:4,  wins:3,  winPct:75.0, avgRCB:177, avgOpp:161 },
    { name:"Rajiv Gandhi\n(Hyderabad)",short:"Rajiv Gandhi",home:false, type:"Batting",  played:3,  wins:1,  winPct:33.3, avgRCB:172, avgOpp:175 },
    { name:"Ekana\n(Lucknow)",         short:"Ekana",       home:false, type:"Bowling",  played:3,  wins:2,  winPct:66.7, avgRCB:168, avgOpp:162 },
    { name:"Sawai Mansingh\n(Jaipur)", short:"Sawai Mansingh",home:false,type:"Neutral", played:3,  wins:1,  winPct:33.3, avgRCB:163, avgOpp:174 },
    { name:"PCA Stadium\n(Mohali)",    short:"Mohali",      home:false, type:"Batting",  played:3,  wins:2,  winPct:66.7, avgRCB:176, avgOpp:168 },
  ],

  // ── Opposition record ────────────────────────────────────────────
  opposition: [
    { opp:"Mumbai Indians",     played:9, wins:5, avgScore:175, avgConceded:167 },
    { opp:"Chennai Super Kings", played:8, wins:3, avgScore:166, avgConceded:172 },
    { opp:"Delhi Capitals",     played:7, wins:5, avgScore:178, avgConceded:163 },
    { opp:"Kolkata Knight Riders",played:7, wins:2, avgScore:162, avgConceded:172 },
    { opp:"Punjab Kings",       played:7, wins:5, avgScore:174, avgConceded:164 },
    { opp:"Rajasthan Royals",   played:7, wins:4, avgScore:174, avgConceded:172 },
    { opp:"Sunrisers Hyderabad",played:7, wins:4, avgScore:179, avgConceded:172 },
    { opp:"Gujarat Titans",     played:6, wins:4, avgScore:171, avgConceded:165 },
    { opp:"Lucknow Super Giants",played:5, wins:4, avgScore:181, avgConceded:165 },
  ],
};

// Computed helpers
DATA.opposition.forEach(o => { o.winPct = +(o.wins / o.played * 100).toFixed(1); });


// ═══════════════════════════════════════════════════════════════════
// 2. STATE
// ═══════════════════════════════════════════════════════════════════
let STATE = {
  season: "all",   // "all" | 2022 | 2023 | 2024 | 2025
  opp:    "all",
  venue:  "all",
  role:   "all",
};

function getFilteredMatches() {
  return DATA.matches.filter(m => {
    if (STATE.season !== "all" && m.season !== +STATE.season) return false;
    if (STATE.opp    !== "all" && m.opp !== STATE.opp)        return false;
    if (STATE.venue  !== "all" && !m.venue.includes(STATE.venue.replace(" (Home)","").replace(" (Away)",""))) return false;
    return true;
  });
}

function getFilteredPlayers() {
  return DATA.players.filter(p => {
    if (STATE.season !== "all" && p.season !== +STATE.season) return false;
    if (STATE.role   !== "all" && p.role !== STATE.role)      return false;
    return true;
  });
}

// ═══════════════════════════════════════════════════════════════════
// 3. PLOTLY LAYOUT DEFAULTS
// ═══════════════════════════════════════════════════════════════════
const LAYOUT_BASE = {
  paper_bgcolor: "transparent",
  plot_bgcolor:  "transparent",
  font:  { family:"Inter, Rajdhani, sans-serif", color:"#9898B8", size:11 },
  margin:{ l:45, r:20, t:10, b:40 },
  colorway: ["#C8102E","#FFB81C","#00F5D4","#B085FF","#FF6B6B","#4ADE80","#FB923C"],
  xaxis: {
    gridcolor:"rgba(255,255,255,0.06)", zerolinecolor:"rgba(255,255,255,0.1)",
    tickfont:{ color:"#9898B8", size:10 }
  },
  yaxis: {
    gridcolor:"rgba(255,255,255,0.06)", zerolinecolor:"rgba(255,255,255,0.1)",
    tickfont:{ color:"#9898B8", size:10 }
  },
  legend: { font:{ color:"#9898B8" }, bgcolor:"rgba(0,0,0,0.3)", bordercolor:"rgba(255,184,28,0.2)", borderwidth:1 },
  hoverlabel:{ bgcolor:"#1A1A38", bordercolor:"#FFB81C", font:{ color:"white", size:12 } },
};

const CONFIG = { displayModeBar:false, responsive:true };

function layout(overrides = {}) {
  return Object.assign({}, LAYOUT_BASE, overrides,
    overrides.xaxis ? { xaxis: Object.assign({}, LAYOUT_BASE.xaxis, overrides.xaxis) } : {},
    overrides.yaxis ? { yaxis: Object.assign({}, LAYOUT_BASE.yaxis, overrides.yaxis) } : {}
  );
}

// ═══════════════════════════════════════════════════════════════════
// 4. KPI UPDATER
// ═══════════════════════════════════════════════════════════════════
function updateKPIs() {
  const ms = getFilteredMatches();
  const ps = getFilteredPlayers();

  const wins    = ms.filter(m => m.result === "Win").length;
  const total   = ms.length || 1;
  const winPct  = (wins / total * 100).toFixed(1);
  const totRuns = ms.reduce((s, m) => s + m.rcb, 0);
  const totWkts = ps.reduce((s, p) => s + (p.wkts||0), 0);
  const avgNRR  = (ms.reduce((s, m) => s + m.nrr, 0) / total).toFixed(3);
  const avgSR   = ps.filter(p=>p.sr>0).length ? (ps.reduce((s,p)=>s+(p.sr||0),0)/ps.filter(p=>p.sr>0).length).toFixed(1) : "–";
  const bowlers = ps.filter(p=>p.eco>0);
  const avgEco  = bowlers.length ? (bowlers.reduce((s,p)=>s+p.eco,0)/bowlers.length).toFixed(2) : "–";

  // Determine delta vs previous season
  let deltaWin = "";
  if (STATE.season !== "all") {
    const prev = DATA.seasonStats.find(s => s.season === +STATE.season - 1);
    const curr = DATA.seasonStats.find(s => s.season === +STATE.season);
    if (prev && curr) {
      const diff = (curr.winPct - prev.winPct).toFixed(1);
      deltaWin = `<span class="${diff>=0?'up':'down'}">${diff>=0?'▲':'▼'} ${Math.abs(diff)}% vs ${+STATE.season-1}</span>`;
    }
  } else {
    deltaWin = "2022–2025 combined";
  }

  document.getElementById("kv-winpct").textContent   = winPct + "%";
  document.getElementById("kd-winpct").innerHTML     = deltaWin;
  document.getElementById("kv-runs").textContent     = totRuns.toLocaleString();
  document.getElementById("kd-runs").textContent     = `${wins}W / ${total-wins}L`;
  document.getElementById("kv-wickets").textContent  = totWkts;
  document.getElementById("kd-wickets").textContent  = ps.length + " player-seasons";
  document.getElementById("kv-nrr").textContent      = avgNRR;
  document.getElementById("kd-nrr").textContent      = "per match avg";
  document.getElementById("kv-sr").textContent       = avgSR;
  document.getElementById("kd-sr").textContent       = "batting SR";
  document.getElementById("kv-economy").textContent  = avgEco;
  document.getElementById("kd-economy").textContent  = "RPO (bowling)";
}

// ═══════════════════════════════════════════════════════════════════
// 5. OVERVIEW CHARTS
// ═══════════════════════════════════════════════════════════════════
function drawWinTrend() {
  const ss = DATA.seasonStats;
  const trace = {
    x: ss.map(s=>s.season.toString()), y: ss.map(s=>s.winPct),
    type:"scatter", mode:"lines+markers+text",
    line:{ color:"#C8102E", width:3 },
    marker:{ size:10, color:ss.map(s=>s.winPct>=55?"#FFB81C":"#C8102E"), line:{color:"white",width:2} },
    text: ss.map(s=>s.winPct.toFixed(1)+"%"),
    textposition:"top center",
    textfont:{ color:"white", size:11, family:"Rajdhani, sans-serif" },
    fill:"tozeroy", fillcolor:"rgba(200,16,46,0.1)",
    name:"Win %",
    hovertemplate:"<b>%{x}</b><br>Win %: %{y:.1f}%<extra></extra>",
  };
  const ref = { type:"line", y0:50, y1:50, x0:ss[0].season.toString(), x1:ss[ss.length-1].season.toString(),
                line:{color:"#00F5D4", dash:"dash", width:1.5} };
  Plotly.newPlot("chart-wintrend", [trace],
    layout({ yaxis:{ range:[0,100], title:"Win %" }, shapes:[ref] }), CONFIG);
}

function drawWLDist() {
  const ss = DATA.seasonStats;
  const trW = { name:"Wins",   x:ss.map(s=>s.season.toString()), y:ss.map(s=>s.wins),   type:"bar", marker:{color:"#C8102E"}, hovertemplate:"<b>%{x}</b><br>Wins: %{y}<extra></extra>" };
  const trL = { name:"Losses", x:ss.map(s=>s.season.toString()), y:ss.map(s=>s.losses), type:"bar", marker:{color:"#FFB81C"}, hovertemplate:"<b>%{x}</b><br>Losses: %{y}<extra></extra>" };
  Plotly.newPlot("chart-wldist", [trW, trL], layout({ barmode:"group" }), CONFIG);
}

function drawRunsCompare() {
  const ss = DATA.seasonStats;
  const trS = { name:"Avg Scored",    x:ss.map(s=>s.season.toString()), y:ss.map(s=>s.avgScore),     type:"bar", marker:{color:"rgba(200,16,46,0.85)"}, hovertemplate:"Avg Scored: %{y}<extra></extra>" };
  const trC = { name:"Avg Conceded",  x:ss.map(s=>s.season.toString()), y:ss.map(s=>s.avgConceded),  type:"bar", marker:{color:"rgba(255,184,28,0.85)"}, hovertemplate:"Avg Conceded: %{y}<extra></extra>" };
  Plotly.newPlot("chart-runs-compare", [trS, trC], layout({ barmode:"group", yaxis:{ range:[140,195] } }), CONFIG);
}

function drawNRR() {
  const ss = DATA.seasonStats;
  const seasons = ss.map(s => s.season.toString());
  const nrrs    = ss.map(s => s.nrr);
  const colors  = nrrs.map(v => v >= 0 ? "#4ADE80" : "#C8102E");
  const signs   = nrrs.map(v => v >= 0 ? "+" : "");

  const tr = {
    x: seasons,
    y: nrrs,
    type: "bar",
    marker: {
      color: colors,
      line: { color: "rgba(255,255,255,0.15)", width: 1 },
      opacity: 0.9,
    },
    text:  nrrs.map((v, i) => signs[i] + v.toFixed(3)),
    textposition: "outside",
    textfont: { color: "white", size: 12, family: "Rajdhani, sans-serif" },
    hovertemplate: "<b>%{x}</b><br>Season NRR: <b>%{y:.3f}</b><extra></extra>",
  };

  // xref:paper is the ONLY safe way to draw a horizontal line on a categorical x-axis
  const zeroLine = {
    type: "line", xref: "paper", yref: "y",
    x0: 0, x1: 1, y0: 0, y1: 0,
    line: { color: "rgba(255,255,255,0.4)", dash: "dash", width: 1.5 }
  };

  Plotly.newPlot("chart-nrr", [tr], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 50, r: 30, t: 35, b: 40 },
    yaxis: {
      title: { text: "Net Run Rate", font: { color: "#9898B8" } },
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont:  { color: "#9898B8" },
      zerolinecolor: "rgba(255,255,255,0.15)",
      range: [
        Math.min(...nrrs) - 0.3,
        Math.max(...nrrs) + 0.3,
      ],
    },
    xaxis: {
      tickfont: { color: "white", size: 12 },
    },
    shapes: [zeroLine],
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}

// ═══════════════════════════════════════════════════════════════════
// 6. TEAM ANALYSIS CHARTS
// ═══════════════════════════════════════════════════════════════════
function drawHomeAway() {
  const seasons = [2022,2023,2024,2025];
  const homeWP=[], awayWP=[];
  seasons.forEach(s => {
    const sm = DATA.matches.filter(m=>m.season===s);
    const h = sm.filter(m=>m.ha==="Home"); const a = sm.filter(m=>m.ha==="Away");
    homeWP.push(+(h.filter(m=>m.result==="Win").length/Math.max(h.length,1)*100).toFixed(1));
    awayWP.push(+(a.filter(m=>m.result==="Win").length/Math.max(a.length,1)*100).toFixed(1));
  });
  const trH = { name:"Home", x:seasons.map(String), y:homeWP, type:"scatter", mode:"lines+markers",
    line:{color:"#C8102E",width:3}, marker:{size:9,color:"#C8102E"},
    fill:"tozeroy", fillcolor:"rgba(200,16,46,0.08)", hovertemplate:"Home Win %: %{y:.1f}%<extra></extra>" };
  const trA = { name:"Away", x:seasons.map(String), y:awayWP, type:"scatter", mode:"lines+markers",
    line:{color:"#FFB81C",width:3, dash:"dot"}, marker:{size:9,color:"#FFB81C"},
    hovertemplate:"Away Win %: %{y:.1f}%<extra></extra>" };
  Plotly.newPlot("chart-homeaway", [trH, trA], layout({ yaxis:{range:[0,100],title:"Win %"} }), CONFIG);
}

function drawToss() {
  const ms = getFilteredMatches();
  const tw = ms.filter(m=>m.toss==="Yes"), tl = ms.filter(m=>m.toss==="No");
  const twW = tw.filter(m=>m.result==="Win").length, twT = tw.length||1;
  const tlW = tl.filter(m=>m.result==="Win").length, tlT = tl.length||1;
  const tr = {
    values:[twW/twT*100, (twT-twW)/twT*100, tlW/tlT*100, (tlT-tlW)/tlT*100],
    labels:["Toss Won → Win","Toss Won → Loss","Toss Lost → Win","Toss Lost → Loss"],
    type:"pie",
    marker:{colors:["#C8102E","#8B0000","#FFB81C","#996600"]},
    hole:0.45,
    textinfo:"percent",
    hovertemplate:"%{label}<br>%{value:.1f}%<extra></extra>",
  };
  Plotly.newPlot("chart-toss", [tr], layout({ margin:{l:10,r:10,t:10,b:10}, showlegend:true }), CONFIG);
}

function drawChaseDefend() {
  const ms = getFilteredMatches();
  // Bat first = toss won + chose bat, OR toss lost + opp chose field
  const batFirst = ms.filter(m =>
    (m.toss === "Yes" && m.tossDec === "bat") ||
    (m.toss === "No"  && m.tossDec === "field")
  );
  // Chase = toss won + chose field, OR toss lost + opp chose bat
  const chaseFirst = ms.filter(m =>
    (m.toss === "Yes" && m.tossDec === "field") ||
    (m.toss === "No"  && m.tossDec === "bat")
  );

  const batW   = batFirst.filter(m => m.result === "Win").length;
  const chaseW = chaseFirst.filter(m => m.result === "Win").length;
  const batPct   = batFirst.length   ? +(batW   / batFirst.length   * 100).toFixed(1) : 0;
  const chasePct = chaseFirst.length ? +(chaseW / chaseFirst.length * 100).toFixed(1) : 0;

  const tr = {
    x: ["Bat First (Defend)", "Field First (Chase)"],
    y: [batPct, chasePct],
    type: "bar",
    marker: {
      color: ["#C8102E", "#FFB81C"],
      line:  { color: "rgba(255,255,255,0.15)", width: 1 },
    },
    text:  [batPct + "%", chasePct + "%"],
    textposition: "outside",
    textfont: { color: "white", size: 14, family: "Rajdhani, sans-serif" },
    customdata: [
      [batFirst.length,   batW],
      [chaseFirst.length, chaseW]
    ],
    hovertemplate: "<b>%{x}</b><br>Win %: %{y:.1f}%<br>Played: %{customdata[0]} | Won: %{customdata[1]}<extra></extra>",
  };
  Plotly.newPlot("chart-chase-defend", [tr], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 45, r: 30, t: 30, b: 50 },
    yaxis: {
      range: [0, 110],
      title: { text: "Win %", font: { color: "#9898B8" } },
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "#9898B8" },
      ticksuffix: "%",
    },
    xaxis: {
      tickfont: { color: "white", size: 12, family: "Rajdhani, sans-serif" },
    },
    shapes: [{
      type: "line", xref: "paper", yref: "y",
      x0: 0, x1: 1, y0: 50, y1: 50,
      line: { color: "#00F5D4", dash: "dash", width: 1.5 }
    }],
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}

function drawOpponent() {
  const opp = [...DATA.opposition].sort((a, b) => b.winPct - a.winPct);
  const names  = opp.map(o => o.opp);
  const winPcts = opp.map(o => o.winPct);
  const colors  = winPcts.map(v => v >= 50 ? "#4ADE80" : "#C8102E");

  const tr = {
    x: names,
    y: winPcts,
    type: "bar",
    marker: { color: colors, line: { color: "rgba(255,255,255,0.1)", width: 0.5 } },
    text:  winPcts.map(v => v.toFixed(0) + "%"),
    textposition: "outside",
    textfont: { color: "white", size: 10 },
    customdata: opp.map(o => [o.played, o.wins]),
    hovertemplate: "<b>%{x}</b><br>Win %: %{y:.1f}%<br>Played: %{customdata[0]} | Won: %{customdata[1]}<extra></extra>",
  };

  // xref:paper avoids categorical axis coordinate problems
  const ref50 = {
    type: "line", xref: "paper", yref: "y",
    x0: 0, x1: 1, y0: 50, y1: 50,
    line: { color: "#00F5D4", dash: "dash", width: 1.5 }
  };

  Plotly.newPlot("chart-opponent", [tr], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 45, r: 20, t: 30, b: 90 },
    yaxis: {
      range: [0, 110],
      title: { text: "Win %", font: { color: "#9898B8" } },
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "#9898B8" },
      ticksuffix: "%",
    },
    xaxis: {
      tickangle: -30,
      tickfont: { color: "white", size: 10 },
    },
    shapes: [ref50],
    annotations: [{ x: 0.98, y: 50, xref: "paper", yref: "y",
      text: "50% line", showarrow: false, font: { color: "#00F5D4", size: 9 },
      xanchor: "right", yanchor: "bottom"
    }],
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}

function drawVenueHeatmap() {
  const v = DATA.venues;
  const shortNames = v.map(vn => vn.short);

  // colorscale keys MUST be numbers 0-1, not strings
  const tr = {
    x: shortNames,
    y: ["Win %", "Avg RCB Score", "Avg Opp Score"],
    z: [
      v.map(vn => vn.winPct),
      v.map(vn => vn.avgRCB),
      v.map(vn => vn.avgOpp),
    ],
    type: "heatmap",
    colorscale: [
      [0,   "#8B0000"],
      [0.5, "#FFB81C"],
      [1,   "#4ADE80"],
    ],
    showscale: true,
    colorbar: {
      tickfont:  { color: "#9898B8", size: 10 },
      title:     { text: "Value", font: { color: "#9898B8", size: 10 }, side: "right" },
    },
    hovertemplate: "<b>%{x}</b><br>%{y}: <b>%{z:.1f}</b><extra></extra>",
    zsmooth: false,
  };

  Plotly.newPlot("chart-venue-heatmap", [tr], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 100, r: 80, t: 15, b: 90 },
    xaxis: {
      tickangle: -35,
      tickfont:  { color: "white", size: 10 },
      showgrid:  false,
    },
    yaxis: {
      tickfont: { color: "white", size: 11 },
      showgrid: false,
    },
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}


// ═══════════════════════════════════════════════════════════════════
// 7. PLAYER CHARTS
// ═══════════════════════════════════════════════════════════════════
function drawTopBatters() {
  const ps = getFilteredPlayers();
  const sum = {};
  ps.filter(p => p.runs > 0).forEach(p => {
    sum[p.name] = (sum[p.name] || 0) + p.runs;
  });
  // Sort ascending so highest is at top in horizontal bar chart
  const sorted = Object.entries(sum)
    .sort((a, b) => a[1] - b[1])  // ascending → top of chart = most runs
    .slice(-12);                    // take last 12 (highest)
  const names = sorted.map(d => d[0]);
  const vals  = sorted.map(d => d[1]);
  const barColors = vals.map((v, i) =>
    i === vals.length - 1 ? "#FFB81C" : "#C8102E"  // gold for top scorer
  );
  const tr = {
    x: vals,
    y: names,
    type: "bar",
    orientation: "h",
    marker: { color: barColors, line: { color: "rgba(255,255,255,0.1)", width: 0.5 } },
    text: vals.map(v => v.toLocaleString()),
    textposition: "outside",
    textfont: { color: "white", size: 10 },
    hovertemplate: "<b>%{y}</b><br>Total Runs: <b>%{x}</b><extra></extra>",
  };
  Plotly.newPlot("chart-top-batters", [tr], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 145, r: 55, t: 10, b: 35 },
    xaxis: {
      title: { text: "Total Runs (2022–2025)", font: { color: "#9898B8" } },
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "#9898B8" },
      zerolinecolor: "rgba(255,255,255,0.1)",
    },
    yaxis: {
      tickfont: { color: "white", size: 11 },
      gridcolor: "rgba(255,255,255,0.04)",
      categoryorder: "array",
      categoryarray: names,
    },
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}

function drawTopBowlers() {
  // Aggregate wickets and economy per bowler across filtered seasons
  const ps = getFilteredPlayers().filter(p => p.wkts > 0);
  const wktMap = {};
  const ecoMap = {};
  const cntMap = {};
  ps.forEach(p => {
    wktMap[p.name] = (wktMap[p.name] || 0) + p.wkts;
    if (p.eco > 0) {
      ecoMap[p.name] = (ecoMap[p.name] || 0) + p.eco;
      cntMap[p.name] = (cntMap[p.name] || 0) + 1;
    }
  });

  // Sort ascending (lowest at bottom), take top 10
  const sorted = Object.entries(wktMap)
    .sort((a, b) => a[1] - b[1])
    .slice(-10);

  const names    = sorted.map(d => d[0]);
  const vals     = sorted.map(d => d[1]);
  const avgEcos  = sorted.map(d => cntMap[d[0]] ? (ecoMap[d[0]] / cntMap[d[0]]).toFixed(2) : "N/A");

  // Highlight the top wicket-taker in RCB red
  const barColors = vals.map((v, i) =>
    i === vals.length - 1 ? "#C8102E" : "#FFB81C"
  );

  const tr = {
    x: vals,
    y: names,
    type: "bar",
    orientation: "h",
    marker: { color: barColors, line: { color: "rgba(255,255,255,0.12)", width: 0.5 } },
    text: vals.map(String),
    textposition: "outside",
    textfont: { color: "white", size: 10 },
    customdata: avgEcos,
    hovertemplate: "<b>%{y}</b><br>Wickets: <b>%{x}</b><br>Avg Economy: <b>%{customdata} RPO</b><extra></extra>",
  };

  Plotly.newPlot("chart-top-bowlers", [tr], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 160, r: 50, t: 10, b: 40 },
    xaxis: {
      title: { text: "Total Wickets (2022\u20132025)", font: { color: "#9898B8", size: 11 } },
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "#9898B8" },
      zerolinecolor: "rgba(255,255,255,0.1)",
      range: [0, Math.max(...vals) * 1.2],
    },
    yaxis: {
      tickfont: { color: "white", size: 11 },
      categoryorder: "array",
      categoryarray: names,
    },
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}

function drawSRvsAvg() {
  const ps = getFilteredPlayers().filter(p=>p.runs>50&&p.avg>0&&p.sr>0);
  const roleColors = {"Batsman":"#C8102E","WK-Batsman":"#FFB81C","All-rounder":"#00F5D4","Bowler":"#B085FF"};
  const byRole = {};
  ps.forEach(p => { (byRole[p.role]||(byRole[p.role]=[])).push(p); });
  const traces = Object.entries(byRole).map(([role,pts]) => ({
    x:pts.map(p=>p.avg), y:pts.map(p=>p.sr),
    mode:"markers+text", type:"scatter", name:role,
    text:pts.map(p=>p.name.split(" ").pop()),
    textposition:"top center", textfont:{size:9,color:"rgba(255,255,255,0.7)"},
    marker:{ size:pts.map(p=>Math.max(8,p.runs/40)), color:roleColors[role]||"grey",
             opacity:0.85, line:{color:"white",width:0.5} },
    hovertemplate:"<b>%{text}</b><br>Avg: %{x:.1f} | SR: %{y:.1f}<extra></extra>",
  }));
  const shapes = [
    { type:"line", x0:25, x1:25, y0:100, y1:190, line:{color:"rgba(255,255,255,0.15)",dash:"dash",width:1} },
    { type:"line", y0:140, y1:140, x0:0, x1:80, line:{color:"rgba(255,255,255,0.15)",dash:"dash",width:1} },
  ];
  Plotly.newPlot("chart-sr-avg", traces,
    layout({ xaxis:{title:"Batting Average"}, yaxis:{title:"Strike Rate"}, shapes }), CONFIG);
}

function drawEconomyChart() {
  const ps = getFilteredPlayers().filter(p => p.eco > 0);
  const avgEco = {};
  const cnt    = {};
  ps.forEach(p => { avgEco[p.name] = (avgEco[p.name] || 0) + p.eco; cnt[p.name] = (cnt[p.name] || 0) + 1; });
  const averaged = Object.entries(avgEco)
    .map(([n, e]) => ({ name: n, eco: +(e / cnt[n]).toFixed(2) }))
    .sort((a, b) => b.eco - a.eco)   // descending: worst economy at top
    .slice(0, 12);
  // Reverse so best (lowest) economy is at TOP of horizontal bar
  const display = [...averaged].reverse();
  const names  = display.map(d => d.name);
  const ecoVals = display.map(d => d.eco);
  const colors  = ecoVals.map(v => v < 8.0 ? "#4ADE80" : v < 9.0 ? "#FFB81C" : "#C8102E");
  const tr = {
    x: ecoVals, y: names,
    type: "bar", orientation: "h",
    marker: { color: colors, line: { color: "rgba(255,255,255,0.1)", width: 0.5 } },
    text: ecoVals.map(v => v.toFixed(2)),
    textposition: "outside",
    textfont: { color: "white", size: 9 },
    hovertemplate: "<b>%{y}</b><br>Economy: %{x:.2f} RPO<extra></extra>",
  };
  const refLine = { type:"line", xref:"x", yref:"paper", x0:8.0, x1:8.0, y0:0, y1:1,
                    line:{ color:"#00F5D4", dash:"dash", width:1.8 } };
  Plotly.newPlot("chart-economy", [tr], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 160, r: 55, t: 10, b: 50 },
    xaxis: {
      title: { text: "Economy Rate (RPO) — lower is better", font: { color: "#9898B8" } },
      range: [5.5, 11.5],
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "#9898B8" },
      zerolinecolor: "rgba(255,255,255,0.1)",
    },
    yaxis: {
      tickfont: { color: "white", size: 10 },
      gridcolor: "rgba(255,255,255,0.04)",
      categoryorder: "array",
      categoryarray: names,
    },
    shapes: [refLine],
    annotations: [{
      x: 8.0, y: 1.04, xref: "x", yref: "paper",
      text: "8.0 ideal", showarrow: false,
      font: { color: "#00F5D4", size: 10 }
    }],
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}

function drawKohliEvolution() {
  const kohli = DATA.players
    .filter(p => p.name === "Virat Kohli")
    .sort((a, b) => a.season - b.season);
  const seasons = kohli.map(k => k.season.toString());
  const trR = {
    x: seasons, y: kohli.map(k => k.runs),
    name: "Runs", type: "bar",
    marker: { color: "rgba(200,16,46,0.85)", line: { color: "#FFB81C", width: 1 } },
    yaxis: "y",
    text: kohli.map(k => k.runs),
    textposition: "outside",
    textfont: { color: "white", size: 12 },
    hovertemplate: "<b>%{x}</b><br>Runs: %{y}<extra></extra>",
  };
  const trSR = {
    x: seasons, y: kohli.map(k => k.sr),
    name: "Strike Rate", type: "scatter", mode: "lines+markers+text",
    line: { color: "#FFB81C", width: 3 },
    marker: { size: 10, color: "#FFB81C", line: { color: "white", width: 1.5 } },
    text: kohli.map(k => k.sr.toFixed(1)),
    textposition: "top center",
    textfont: { color: "#FFB81C", size: 11 },
    yaxis: "y2",
    hovertemplate: "<b>%{x}</b><br>Strike Rate: %{y:.1f}<extra></extra>",
  };
  Plotly.newPlot("chart-kohli", [trR, trSR], {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    margin: { l: 50, r: 55, t: 20, b: 40 },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
    xaxis: {
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "#9898B8" },
      zerolinecolor: "rgba(255,255,255,0.1)",
    },
    yaxis: {
      title: { text: "Season Runs", font: { color: "white" } },
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "white" },
      range: [0, 900],
    },
    yaxis2: {
      title: { text: "Strike Rate", font: { color: "#FFB81C" } },
      overlaying: "y",
      side: "right",
      gridcolor: "transparent",
      tickfont: { color: "#FFB81C" },
      range: [120, 160],
    },
    legend: { font: { color: "#9898B8" }, bgcolor: "rgba(0,0,0,0.3)", bordercolor: "rgba(255,184,28,0.2)", borderwidth: 1 },
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
  }, CONFIG);
}

// ═══════════════════════════════════════════════════════════════════
// 8. MATCH TABLE
// ═══════════════════════════════════════════════════════════════════
function buildMatchTable() {
  const ms = getFilteredMatches();
  const tbody = document.getElementById("matchTableBody");
  const badge = document.getElementById("match-count-badge");
  badge.textContent = ms.length + " matches";

  let html = "";
  ms.forEach(function(m) {
    // ── Core derived values ────────────────────────────────────────
    const isWin     = (m.result === "Win");
    const tossWon   = (m.toss === "Yes");
    const runDiff   = Math.abs(m.rcb - m.oppR);

    // ── Toss column ───────────────────────────────────────────────
    const tossClr  = tossWon ? "#4ADE80" : "#C8102E";
    const tossMark = tossWon ? "\u2705" : "\u274C";
    const tossLbl  = tossWon ? "Won" : "Lost";

    // ── RCB Innings column: use rcbBatted field ────────────────────
    //    rcbBatted=true  → RCB batted 1st (defended)
    //    rcbBatted=false → RCB fielded 1st (chased)
    const rcbBat     = m.rcbBatted === true;
    const inningsLbl = rcbBat ? "\uD83C\uDFCF Bat" : "\uD83C\uDFAF Field";
    const inningsClr = rcbBat ? "#FFB81C" : "#00F5D4";

    // ── Margin column: runs if defended, wickets-proxy if chased ──
    let marginTxt, marginClr;
    if (isWin) {
      if (rcbBat) {
        marginTxt = "+" + runDiff + " runs";
      } else {
        const approxWkts = Math.max(1, Math.min(9, Math.round(runDiff / 10)));
        marginTxt = "by ~" + approxWkts + " wkt" + (approxWkts !== 1 ? "s" : "");
      }
      marginClr = "#4ADE80";
    } else {
      if (rcbBat) {
        marginTxt = "-" + runDiff + " runs";
      } else {
        // RCB chased → lost (opponent defended successfully)
        marginTxt = "\u274C by " + runDiff + " runs";
      }
      marginClr = "#C8102E";
    }

    // ── NRR ───────────────────────────────────────────────────────
    const nrrClr = (m.nrr >= 0) ? "#4ADE80" : "#C8102E";
    const nrrTxt = (m.nrr >= 0 ? "+" : "") + m.nrr.toFixed(3);

    // ── CSS classes ───────────────────────────────────────────────
    const haClass  = (m.ha === "Home") ? "home-badge" : "away-badge";
    const resClass = isWin ? "win-badge" : "loss-badge";
    const resTxt   = isWin ? "\u2705 Win" : "\u274C Loss";
    const venueShort = m.venue.split(",")[0];

    html += "<tr>";
    html += "<td style='color:#FFB81C;font-weight:700;'>" + m.season + "</td>";
    html += "<td style='color:#9898B8;'>M" + m.no + "</td>";
    html += "<td style='font-weight:600;'>" + m.opp + "</td>";
    html += "<td title='" + m.venue + "' style='max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#9898B8;'>" + venueShort + "</td>";
    html += "<td class='" + haClass + "'>" + m.ha + "</td>";
    html += "<td><span style='color:" + tossClr + ";font-weight:600;'>" + tossMark + " " + tossLbl + "</span></td>";
    html += "<td style='color:" + inningsClr + ";font-weight:600;'>" + inningsLbl + "</td>";
    html += "<td style='color:white;font-weight:700;font-size:14px;'>" + m.rcb + "</td>";
    html += "<td style='color:#9898B8;'>" + m.oppR + "</td>";
    html += "<td class='" + resClass + "'>" + resTxt + "</td>";
    html += "<td style='color:" + marginClr + ";font-weight:600;font-size:11px;'>" + marginTxt + "</td>";
    html += "<td style='color:" + nrrClr + ";font-family:Rajdhani,sans-serif;'>" + nrrTxt + "</td>";
    html += "</tr>";
  });
  tbody.innerHTML = html;
}

function filterMatchTable() {
  const q = document.getElementById("matchSearch").value.toLowerCase();
  document.querySelectorAll("#matchTableBody tr").forEach(tr => {
    tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
  });
}

function drawMatchScoreDist() {
  const ms = getFilteredMatches();
  const rcbScores = ms.map(m=>m.rcb);
  const oppScores = ms.map(m=>m.oppR);
  const tr1 = { x:rcbScores, name:"RCB Scores", type:"histogram", marker:{color:"rgba(200,16,46,0.75)"}, opacity:0.85, nbinsx:12, hovertemplate:"Score: %{x}<br>Count: %{y}<extra></extra>" };
  const tr2 = { x:oppScores, name:"Opp Scores", type:"histogram", marker:{color:"rgba(255,184,28,0.75)"}, opacity:0.85, nbinsx:12, hovertemplate:"Score: %{x}<br>Count: %{y}<extra></extra>" };
  Plotly.newPlot("chart-score-dist", [tr1,tr2], layout({ barmode:"overlay", xaxis:{title:"Runs"}, yaxis:{title:"Count"} }), CONFIG);
}

function drawMatchScatter() {
  const ms = getFilteredMatches();
  const wins  = ms.filter(m=>m.result==="Win");
  const loses = ms.filter(m=>m.result==="Loss");
  const mkWin  = { x:wins.map(m=>m.oppR),  y:wins.map(m=>m.rcb),  mode:"markers", type:"scatter", name:"Win",
    marker:{color:"#4ADE80",size:8,opacity:0.85,line:{color:"white",width:0.5}},
    text:wins.map(m=>`${m.season} vs ${m.opp}`), hovertemplate:"%{text}<br>RCB: %{y} | Opp: %{x}<extra></extra>" };
  const mkLoss = { x:loses.map(m=>m.oppR), y:loses.map(m=>m.rcb), mode:"markers", type:"scatter", name:"Loss",
    marker:{color:"#C8102E",size:8,opacity:0.85,line:{color:"white",width:0.5}},
    text:loses.map(m=>`${m.season} vs ${m.opp}`), hovertemplate:"%{text}<br>RCB: %{y} | Opp: %{x}<extra></extra>" };
  const diag = { x:[140,230], y:[140,230], mode:"lines", type:"scatter", name:"Equal",
    line:{color:"rgba(255,255,255,0.2)", dash:"dash"}, hoverinfo:"skip" };
  Plotly.newPlot("chart-match-scatter", [mkWin,mkLoss,diag],
    layout({ xaxis:{title:"Opponent Runs"}, yaxis:{title:"RCB Runs"} }), CONFIG);
}

// ═══════════════════════════════════════════════════════════════════
// 9. ADVANCED CHARTS
// ═══════════════════════════════════════════════════════════════════
function drawPhaseCharts() {
  const seasons = [2022,2023,2024,2025];
  const phases = ["Powerplay","Middle","Death"];
  const phaseColors = {Powerplay:"#C8102E", Middle:"#FFB81C", Death:"#00F5D4"};
  const chartIds = {Powerplay:"chart-pp", Middle:"chart-mid", Death:"chart-death"};

  phases.forEach(phase => {
    let data;
    if (STATE.season !== "all") {
      const s = +STATE.season;
      data = [[s.toString(), DATA.phaseData[s][phase].rr]];
    } else {
      data = seasons.map(s=>[s.toString(), DATA.phaseData[s][phase].rr]);
    }
    const xLabels = data.map(d=>d[0]);
    const yVals   = data.map(d=>d[1]);
    const tr = {
      x:xLabels, y:yVals,
      type:"bar",
      marker:{ color:phaseColors[phase] },
      text:yVals.map(v=>v.toFixed(2)),
      textposition:"outside", textfont:{color:"white",size:11},
      hovertemplate:"<b>%{x}</b><br>Run Rate: %{y:.2f}<extra></extra>",
    };
    // Use a horizontal line annotation instead of shape (avoids categorical axis issues)
    const annotation = {
      type:"line", xref:"paper", yref:"y",
      x0:0, x1:1, y0:8.0, y1:8.0,
      line:{color:"rgba(0,245,212,0.5)",dash:"dash",width:1.5}
    };
    Plotly.newPlot(chartIds[phase], [tr],
      layout({ yaxis:{range:[5,13.5],title:"RPO"}, shapes:[annotation] }), CONFIG);
  });
}

function drawImpactScores() {
  const ps = getFilteredPlayers();
  const sum={}, cnt={}, roleMap={};
  ps.forEach(p => { sum[p.name]=(sum[p.name]||0)+p.impact; cnt[p.name]=(cnt[p.name]||0)+1; roleMap[p.name]=p.role; });
  const avg = Object.entries(sum).map(([n,s])=>({name:n, impact:+(s/cnt[n]).toFixed(1), role:roleMap[n]}))
                    .sort((a,b)=>b.impact-a.impact).slice(0,15);
  const roleColors = {"Batsman":"#C8102E","WK-Batsman":"#E8203E","All-rounder":"#00F5D4","Bowler":"#FFB81C"};

  // Group by role for separate traces (enables clean legend)
  const roleGroups = {};
  avg.forEach(d => { (roleGroups[d.role] || (roleGroups[d.role] = [])).push(d); });

  const traces = Object.entries(roleGroups).map(([role, items]) => ({
    x: items.map(d => d.impact),
    y: items.map(d => d.name),
    type: "bar", orientation: "h",
    name: role,
    marker: { color: roleColors[role] || "grey" },
    text: items.map(d => d.impact.toFixed(1)),
    textposition: "outside",
    textfont: { color: "white", size: 10 },
    hovertemplate: "<b>%{y}</b><br>" + role + "<br>Impact: %{x:.1f}<extra></extra>",
  }));

  // Build a flat sorted list for correct y-axis ordering
  const allNames = avg.map(d => d.name);

  Plotly.newPlot("chart-impact", traces, {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    barmode: "overlay",
    margin: { l: 175, r: 65, t: 15, b: 40 },
    xaxis: {
      title: { text: "Avg Impact Score per Season", font: { color: "#9898B8" } },
      range:  [0, 115],
      gridcolor: "rgba(255,255,255,0.06)",
      tickfont: { color: "#9898B8" },
      zerolinecolor: "rgba(255,255,255,0.1)",
    },
    yaxis: {
      tickfont: { color: "white", size: 10 },
      categoryorder: "array",
      categoryarray: allNames.slice().reverse(), // reverse so rank 1 is at top
    },
    legend: {
      orientation: "h", x: 0, y: -0.1,
      font: { color: "#9898B8", size: 11 },
      bgcolor: "rgba(0,0,0,0.3)",
    },
    hoverlabel: { bgcolor: "#1A1A38", bordercolor: "#FFB81C", font: { color: "white", size: 12 } },
    font: { family: "Inter, sans-serif", color: "#9898B8" },
  }, CONFIG);
}

function drawRadar() {
  const cats = ["Win %","Batting SR","Economy Inv","PP Run Rate","Death Rate","NRR Score"];
  const seasons = [2022,2023,2024,2025];
  // Explicit rgba fillcolors (hex doesn't work for polar fill)
  const lineColors = ["#C8102E","#FFB81C","#00F5D4","#B085FF"];
  const fillColors = ["rgba(200,16,46,0.15)","rgba(255,184,28,0.15)","rgba(0,245,212,0.12)","rgba(176,133,255,0.12)"];

  const traces = seasons.map((s,i) => {
    const sd = DATA.seasonStats.find(ss=>ss.season===s);
    const pd = DATA.phaseData[s];
    const vals = [
      Math.min(sd.winPct, 80),
      Math.max(0, sd.avgStrikeRate - 110),
      Math.max(0, (12.5 - sd.avgEconomy) * 6),
      Math.max(0, (pd.Powerplay.rr - 6) * 14),
      Math.max(0, (pd.Death.rr - 8) * 10),
      Math.max(0, (sd.nrr + 0.5) * 38),
    ];
    return {
      type: "scatterpolar",
      r:     [...vals, vals[0]],
      theta: [...cats, cats[0]],
      fill:  "toself",
      name:  s.toString(),
      fillcolor: fillColors[i],
      line:  { color: lineColors[i], width: 2.5 },
      marker:{ size: 6, color: lineColors[i] },
      hovertemplate: "<b>%{theta}</b><br>Score: %{r:.1f}<extra></extra>",
    };
  });

  Plotly.newPlot("chart-radar", traces, {
    paper_bgcolor: "transparent",
    plot_bgcolor:  "transparent",
    font: { family:"Inter, sans-serif", color:"#9898B8", size:11 },
    polar: {
      bgcolor: "rgba(26,26,56,0.6)",
      radialaxis: {
        visible: true,
        gridcolor: "rgba(255,255,255,0.1)",
        linecolor: "rgba(255,255,255,0.1)",
        tickfont:  { color:"rgba(255,255,255,0.35)", size:9 },
        range: [0, 80],
      },
      angularaxis: {
        gridcolor: "rgba(255,255,255,0.1)",
        linecolor: "rgba(255,255,255,0.15)",
        tickfont:  { color:"#CCCCDD", size:11 },
      },
    },
    legend: { font:{color:"#9898B8"}, bgcolor:"rgba(0,0,0,0.4)", bordercolor:"rgba(255,184,28,0.2)", borderwidth:1, x:1.02, y:0.5 },
    hoverlabel: { bgcolor:"#1A1A38", bordercolor:"#FFB81C", font:{ color:"white", size:12 } },
    margin: { l:60, r:80, t:20, b:40 },
  }, CONFIG);
}

// ═══════════════════════════════════════════════════════════════════
// 10. TAB SWITCHING
// ═══════════════════════════════════════════════════════════════════
function showTab(tab) {
  document.querySelectorAll(".tab-section").forEach(s=>s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b=>b.classList.remove("active"));
  document.getElementById(`tab-${tab}`).classList.add("active");
  document.getElementById(`nav-${tab}`).classList.add("active");

  // Lazy-render charts
  if (tab === "overview") { drawWinTrend(); drawWLDist(); drawRunsCompare(); drawNRR(); }
  if (tab === "team")     { drawHomeAway(); drawToss(); drawChaseDefend(); drawOpponent(); drawVenueHeatmap(); }
  if (tab === "player")   { drawTopBatters(); drawTopBowlers(); drawSRvsAvg(); drawEconomyChart(); drawKohliEvolution(); }
  if (tab === "match")    { buildMatchTable(); drawMatchScoreDist(); drawMatchScatter(); }
  if (tab === "advanced") { drawPhaseCharts(); drawImpactScores(); drawRadar(); }
}

// ═══════════════════════════════════════════════════════════════════
// 11. FILTER HANDLERS
// ═══════════════════════════════════════════════════════════════════
function filterSeason(s) {
  STATE.season = s;
  document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active", c.dataset.season===s));
  refresh();
}

function applyFilters() {
  STATE.opp   = document.getElementById("oppFilter").value;
  STATE.venue = document.getElementById("venueFilter").value;
  STATE.role  = document.getElementById("roleFilter").value;
  refresh();
}

function resetFilters() {
  STATE = { season:"all", opp:"all", venue:"all", role:"all" };
  document.getElementById("oppFilter").value   = "all";
  document.getElementById("venueFilter").value = "all";
  document.getElementById("roleFilter").value  = "all";
  document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c.dataset.season==="all"));
  refresh();
}

function refresh() {
  updateKPIs();
  // Re-draw whichever tab is active
  const active = document.querySelector(".tab-section.active");
  if (!active) return;
  const tab = active.id.replace("tab-","");
  showTab(tab);
}

// ═══════════════════════════════════════════════════════════════════
// 12. INIT
// ═══════════════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  updateKPIs();
  showTab("overview");
});

/**
 * One object per rumor-to-contract chain. To add a row, copy an object and
 * keep feeKind honest: "reported" only when a source prints a dollar fee for
 * that contract; "estimate" only with guaranteeAmount set (the page applies
 * 4%); "unknown" when the guarantee was not published; "none" when no new
 * contract followed. Never put a calculated number in reportedAmount.
 */
import { ESTIMATE_RATE, estimateFee } from "../format";

export type Season = "2023-24" | "2024-25" | "2025-26";
export type Outcome = "extension" | "new-hire" | "no-deal";
export type FeeKind = "reported" | "estimate" | "unknown" | "none";

export type Source = {
  label: string;
  url: string;
};

/** School and role that were open. Not the coach's later contract when those differ. */
export type Opening = {
  school: string;
  role: string;
};

export type Chain = {
  id: string;
  season: Season;
  date: string;
  coach: string;
  role: string;
  cameFrom: string | null;
  school: string;
  aliases: string[];
  rumor: string;
  outcome: Outcome;
  outcomeDetail: string;
  payLabel: string;
  payDetail: string;
  /**
   * Contract pay total already stated for this row.
   * Null when the row has no new contract, or only a rate with no published total.
   */
  payAmount: number | null;
  guaranteeAmount: number | null;
  guaranteeDetail: string;
  agent: string | null;
  agentDetail: string;
  feeKind: FeeKind;
  /** Dollar fee a source actually published. Leave unset unless feeKind is "reported". */
  reportedAmount?: number;
  feeDetail: string;
  sources: Source[];
  /**
   * Vacancy that started the rumor, or the open job the new contract filled.
   * Empty only when the row's sources do not name an opening.
   */
  openings: Opening[];
  search: string;
};

type ChainInput = Omit<Chain, "search" | "openings" | "payAmount">;

const rows: ChainInput[] = [
  {
    id: "deboer-alabama-2024",
    season: "2023-24",
    date: "2024-01-12",
    coach: "Kalen DeBoer",
    role: "Head coach",
    cameFrom: "Washington head coach",
    school: "Alabama",
    aliases: ["Crimson Tide", "Bama"],
    rumor:
      "Nick Saban retired on Jan. 10, 2024. ESPN reported that Alabama athletic director Greg Byrne talked seriously the next day with Washington’s Kalen DeBoer and Florida State’s Mike Norvell, and that both were represented by Jimmy Sexton. DeBoer was finalizing an Alabama deal by the afternoon of Jan. 12. Washington offered a raise, to a base of $9 million that could reach $9.6 million; he turned it down. He had made $4.2 million at Washington.",
    outcome: "new-hire",
    outcomeDetail:
      "Alabama hired DeBoer. The trustees’ compensation committee later approved an eight-year contract worth at least $87 million, running through Dec. 31, 2031. Pay starts at $10 million in 2024 and rises $250,000 a year to $11.75 million in 2031.",
    payLabel: "$87 million over 8 years",
    payDetail:
      "Year-by-year salary published by AL.com: $10 million, $10.25 million, $10.5 million, $10.75 million, $11 million, $11.25 million, $11.5 million, $11.75 million. Those eight figures sum to $87 million. Associated Press described the same eight-year, $87 million deal, starting at $10 million.",
    guaranteeAmount: 78_300_000,
    guaranteeDetail:
      "AL.com reported that if Alabama fires DeBoer without cause, he is paid 90 percent of the remaining deal. Applied to the full $87 million at the start of the contract, that is $78.3 million. This estimate uses that opening guarantee. It is not a statement that the agent was paid this amount.",
    agent: "Jimmy Sexton (CAA)",
    agentDetail:
      "AL.com’s contract story says the perks were negotiated by DeBoer and agent Jimmy Sexton. ESPN reported Sexton represented both DeBoer and Norvell during the search.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of the $78.3 million opening without-cause guarantee.",
    sources: [
      {
        label: "ESPN — Alabama’s 49-hour search",
        url: "https://www.espn.com/college-football/story/_/id/39623503/how-alabama-moved-nick-saban-kalen-deboer-49-hours",
      },
      {
        label: "AP — eight-year, $87 million deal",
        url: "https://apnews.com/article/alabama-deboer-oats-byrne-contracts-1b6255e8731410cb148d0322b89ca798",
      },
      {
        label: "AL.com — buyout, yearly pay, and Sexton",
        url: "https://www.al.com/alabamafootball/2024/03/kalen-deboer-contract-details-buyout-bonuses-and-perks-for-new-alabama-coach.html",
      },
    ],
  },
  {
    id: "norvell-fsu-2024",
    season: "2023-24",
    date: "2024-01-12",
    coach: "Mike Norvell",
    role: "Head coach",
    cameFrom: null,
    school: "Florida State",
    aliases: ["FSU", "Seminoles", "Alabama"],
    rumor:
      "Norvell was the other coach Byrne talked to for the Alabama job. On Jan. 12, 2024 he said he was staying, and Florida State announced an enhanced contract. On3, citing Florida State sources, reported Alabama was prepared to offer him the job if he would leave. The written extension was signed Feb. 16, 2024.",
    outcome: "extension",
    outcomeDetail:
      "Eight-year deal. On3’s copy of the extension: $10 million in 2024, then $150,000 more each year, to $11.05 million in 2031. Those eight salaries sum to $84.2 million. The Athletic reported the agreement on Jan. 12 as eight years at more than $10 million a year.",
    payLabel: "$84.2 million over 8 years",
    payDetail:
      "Schedule from the Feb. 16, 2024 extension, as released to reporters: 2024 $10 million, 2025 $10.15 million, 2026 $10.30 million, 2027 $10.45 million, 2028 $10.60 million, 2029 $10.75 million, 2030 $10.90 million, 2031 $11.05 million. In December 2024 Norvell agreed to cut his 2025 pay to $5.65 million. This row uses the extension as signed, not that later cut. USA TODAY lists the amended 2025 figure.",
    guaranteeAmount: 71_570_000,
    guaranteeDetail:
      "CBS Sports describes the extension’s buyout as 85 percent of the remaining contract. Applied to the full $84.2 million schedule at signing, that is $71.57 million. CBS’s later snapshot, after the 2024 season and the 2025 pay cut, is a smaller remaining balance. The estimate uses the extension schedule.",
    agent: "Jimmy Sexton (CAA)",
    agentDetail:
      "Yahoo’s Ross Dellenger, quoted by On3 during the Alabama search, said Sexton represents Norvell, DeBoer, Steve Sarkisian, and Lane Kiffin.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this extension. The figure is 4% of the $71.57 million figure above.",
    sources: [
      {
        label: "The Athletic — extension announced Jan. 12, 2024",
        url: "https://www.nytimes.com/athletic/5198945/2024/01/12/florida-state-mike-norvell-extension/",
      },
      {
        label: "On3 — salary schedule from the signed extension",
        url: "https://www.on3.com/teams/florida-state-seminoles/news/10-million-and-counting-florida-state-releases-details-for-mike-norvell-contract-extension/",
      },
      {
        label: "CBS Sports — 85% buyout",
        url: "https://www.cbssports.com/college-football/news/mike-norvell-buyout-contract-florida-state-head-coach/",
      },
      {
        label: "On3 — Dellenger on Sexton’s clients in the search",
        url: "https://www.on3.com/college/alabama-crimson-tide/news/role-of-jimmy-sexton-in-the-alabama-head-coach-search-replace-nick-saban-retirement/",
      },
    ],
  },
  {
    id: "sarkisian-texas-2024",
    season: "2023-24",
    date: "2024-01-12",
    coach: "Steve Sarkisian",
    role: "Head coach",
    cameFrom: null,
    school: "Texas",
    aliases: ["Longhorns", "UT", "Alabama"],
    rumor:
      "Sarkisian was publicly linked to the same Alabama opening. On Jan. 12, 2024 the Texas program posted that he was staying. ESPN reported Texas was already working on an extension of the six-year, $34.2 million contract he signed in 2021.",
    outcome: "extension",
    outcomeDetail:
      "The University of Texas System Board of Regents approved the extension on Feb. 22, 2024. It runs through 2030. Associated Press reported guaranteed compensation of $10.3 million in 2024, then $100,000 annual raises, to $10.9 million in 2030. His previous deal called for $5.8 million in 2024.",
    payLabel: "$10.3 million in 2024",
    payDetail:
      "Seven seasons, 2024 through 2030: $10.3 million rising by $100,000 a year to $10.9 million. That schedule sums to $74.2 million. AP also reported a one-time $300,000 bonus. Incentives are on top of these figures and are not in the fee math.",
    guaranteeAmount: 63_070_000,
    guaranteeDetail:
      "Inside Texas, via an open-records request reported by On3, found that a without-cause firing owes Sarkisian 85 percent of the remaining balance, up from 70 percent on the old deal. Applied to the full $74.2 million schedule, that is $63.07 million. The same report lists $54,315,000 if he were fired after the 2024 season, which is 85 percent of the 2025–30 balance ($63.9 million). Through Dec. 31, 2026 the contract also requires him to seek football work and lets Texas offset new income. This estimate uses the opening 85 percent and does not subtract a hypothetical offset.",
    agent: "Jimmy Sexton (CAA)",
    agentDetail:
      "Dellenger, quoted by On3 during the Alabama search, named Sarkisian among Sexton’s clients.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this extension. The figure is 4% of the $63.07 million opening guarantee.",
    sources: [
      {
        label: "ESPN — Sarkisian and Norvell stay during the Alabama search",
        url: "https://www.espn.com/espn/print?id=39294235",
      },
      {
        label: "AP — regents approve the extension",
        url: "https://ktla.com/sports/ap-sports/ap-texas-regents-approve-sarkisian-contract-extension-and-raise-to-more-than-10-million/",
      },
      {
        label: "On3 — contract buyout schedule",
        url: "https://www.on3.com/teams/texas-longhorns/news/documents-reveal-details-of-steve-sarkisians-contract-extension-including-buyout-numbers/",
      },
    ],
  },
  {
    id: "lanning-alabama-2024",
    season: "2023-24",
    date: "2024-01-11",
    coach: "Dan Lanning",
    role: "Head coach",
    cameFrom: null,
    school: "Alabama",
    aliases: ["Oregon", "Ducks"],
    rumor:
      "After Saban retired, Lanning was widely named as a candidate for Alabama. On Jan. 11, 2024 he posted that the Ducks were not going anywhere and he was not leaving. ESPN reported that post as him taking himself out of the search.",
    outcome: "no-deal",
    outcomeDetail:
      "He did not take Alabama, and Oregon did not announce a new contract that week. He was already under a July 2023 extension that ran, with an automatic extra year, through January 2030.",
    payLabel: "No new contract",
    payDetail:
      "OregonLive reported his then-current deal, not a new one: about $7.2 million in salary plus $1 million in deferred compensation for the year beginning Feb. 1, 2024, and a $20 million buyout. A later Oregon raise, in March 2025, is not this row.",
    guaranteeAmount: null,
    guaranteeDetail:
      "No new guaranteed money followed this rumor. The $20 million figure is the buyout on the contract he already had.",
    agent: null,
    agentDetail:
      "The January 2024 reports used here do not name Lanning’s agent. A name is not shown.",
    feeKind: "none",
    feeDetail:
      "No new contract, so there is no fee to report and nothing to estimate.",
    sources: [
      {
        label: "OregonLive — Lanning says he is staying",
        url: "https://www.oregonlive.com/ducks/2024/01/dan-lanning-the-ducks-arent-going-anywhere-and-im-not-leaving.html",
      },
      {
        label: "ESPN — Lanning, Norvell, and Sarkisian during the search",
        url: "https://www.espn.com/espn/print?id=39294235",
      },
    ],
  },
  {
    id: "elko-tamu-2023",
    season: "2023-24",
    date: "2023-11-27",
    coach: "Mike Elko",
    role: "Head coach",
    cameFrom: "Duke head coach, former Texas A&M defensive coordinator",
    school: "Texas A&M",
    aliases: ["Aggies", "A&M", "TAMU"],
    rumor:
      "Texas A&M fired Jimbo Fisher in November 2023 and went looking for a head coach. Duke’s Mike Elko, the Aggies’ defensive coordinator from 2018 to 2021, was hired on Nov. 27. Sports Illustrated reported that Kentucky’s Mark Stoops was discussed and did not get the job.",
    outcome: "new-hire",
    outcomeDetail:
      "Six years, $42 million in total value, $7 million a year, through Jan. 31, 2030, plus up to $3.5 million in playoff incentives. The Texas A&M University System regents authorized those terms on Nov. 30, 2023. A later A&M extension is not this row.",
    payLabel: "$42 million over 6 years",
    payDetail:
      "CBS Sports and the regents’ release both use $7 million in annual pay. Six times $7 million is $42 million. Incentives and an $11 million staff pool are separate and are not in the fee math.",
    guaranteeAmount: 31_500_000,
    guaranteeDetail:
      "CBS Sports reported a without-cause buyout of 75 percent of remaining value in years 1–3, then 80 percent in years 4–6. At the start, all $42 million was remaining and the 75 percent rate applied, which is $31.5 million.",
    agent: "Clint Dowdle (WME)",
    agentDetail:
      "Sports Illustrated reported on Nov. 27, 2023 that Dowdle, who had left CAA for WME, represented both Elko and Michigan State’s Jonathan Smith.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of the $31.5 million opening guarantee.",
    sources: [
      {
        label: "CBS Sports — six years, $42 million, 75% then 80%",
        url: "https://www.cbssports.com/college-football/news/mike-elko-contract-salary-deal-for-new-texas-a-m-coach-heavy-on-incentives-for-postseason-success/",
      },
      {
        label: "Texas A&M System — regents authorize the terms",
        url: "https://tamus.edu/news/2023/11/30/regents-authorize-contract-terms-for-coach-mike-elko/",
      },
      {
        label: "Sports Illustrated — Dowdle represents Elko and Smith",
        url: "https://www.si.com/college/2023/11/27/texas-am-vetoed-hiring-mark-stoops-kentucky-head-coach",
      },
    ],
  },
  {
    id: "smith-msu-2023",
    season: "2023-24",
    date: "2023-11-25",
    coach: "Jonathan Smith",
    role: "Head coach",
    cameFrom: "Oregon State head coach",
    school: "Michigan State",
    aliases: ["MSU", "Spartans"],
    rumor:
      "Michigan State’s head-coaching opening after Mel Tucker’s firing ended with Oregon State’s Jonathan Smith. MLive reported he was hired on Saturday, Nov. 25, 2023, and introduced on Nov. 28, when the school released the term sheet.",
    outcome: "new-hire",
    outcomeDetail:
      "Seven years and $52.85 million. Pay is $7.25 million in 2024 and rises $100,000 a year to $7.85 million in 2030. Michigan State also paid his $3 million Oregon State buyout. The board still had to give final approval after the term sheet.",
    payLabel: "$52.85 million over 7 years",
    payDetail:
      "MLive’s term sheet: $7.25 million, $7.35 million, $7.45 million, $7.55 million, $7.65 million, $7.75 million, $7.85 million. Those seven figures sum to $52.85 million. USA TODAY’s 2024 and 2025 listings show $7.25 million and $7.35 million, matching the first two years.",
    guaranteeAmount: 44_922_500,
    guaranteeDetail:
      "MLive reported the deal is 85 percent guaranteed by the school. Eighty-five percent of $52.85 million is $44,922,500.",
    agent: "Clint Dowdle (WME)",
    agentDetail:
      "Sports Illustrated’s Nov. 27, 2023 account of the carousel named Smith as a Dowdle client, in the same sentence as Elko.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of $44,922,500.",
    sources: [
      {
        label: "MLive — seven-year, $52.85 million term sheet",
        url: "https://www.mlive.com/spartans/2023/11/michigan-states-jonathan-smith-signs-7-year-5285-million-deal.html",
      },
      {
        label: "USA TODAY — Smith’s listed pay",
        url: "https://sportsdata.usatoday.com/ncaa/salaries/football/coach/3513",
      },
      {
        label: "Sports Illustrated — Dowdle represents Smith",
        url: "https://www.si.com/college/2023/11/27/texas-am-vetoed-hiring-mark-stoops-kentucky-head-coach",
      },
    ],
  },
  {
    id: "moore-michigan-2024",
    season: "2023-24",
    date: "2024-01-26",
    coach: "Sherrone Moore",
    role: "Head coach",
    cameFrom: "Michigan offensive coordinator",
    school: "Michigan",
    aliases: ["Wolverines"],
    rumor:
      "Jim Harbaugh left Michigan for the NFL in January 2024. Offensive coordinator Sherrone Moore, who had been acting head coach, was the internal choice. Michigan named him head coach on Jan. 26, 2024, and MLive published the terms the same day from the athletic department.",
    outcome: "new-hire",
    outcomeDetail:
      "Five years, through Jan. 31, 2029. Salary starts at $5.5 million and rises 2 percent a year, plus a $500,000 retention bonus each year. Michigan fired Moore for cause in December 2025. The fee line is about the contract as signed, not a without-cause buyout that was paid out.",
    payLabel: "$5.5 million to start",
    payDetail:
      "Five salaries at 2 percent annual raises: $5,500,000, $5,610,000, $5,722,200, $5,836,644, and $5,953,376.88, which sum to $28,622,220.88. Retention bonuses of $500,000 a year are another $2.5 million if each one is earned. On-field bonuses are separate.",
    guaranteeAmount: 21_466_666,
    guaranteeDetail:
      "MLive reported that a firing without cause owes 75 percent of remaining pay. Seventy-five percent of the $28,622,220.88 salary schedule is $21,466,665.66, shown here as $21,466,666. The estimate does not include the $500,000 retention bonuses, because the story did not say those bonuses sit inside the 75 percent.",
    agent: null,
    agentDetail: "The contract story used here does not name Moore’s agent.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of the rounded $21,466,666 salary guarantee. Four percent of the unrounded $21,466,665.66 is $858,666.63, which rounds to the same dollar.",
    sources: [
      {
        label: "MLive — five-year terms, 75% without cause",
        url: "https://www.mlive.com/wolverines/2024/01/sherrone-moore-contract-at-michigan-years-salary-incentives-disclosed.html",
      },
      {
        label: "On3 — Moore had been fired by mid-December 2025",
        url: "https://www.on3.com/news/jedd-fisch-addresses-future-washington-i-expect-to-be-here-2026/",
      },
    ],
  },
  {
    id: "fisch-washington-2024",
    season: "2023-24",
    date: "2024-01-14",
    coach: "Jedd Fisch",
    role: "Head coach",
    cameFrom: "Arizona head coach",
    school: "Washington",
    aliases: ["Huskies", "UW"],
    rumor:
      "DeBoer’s move to Alabama opened Washington. Arizona head coach Jedd Fisch was hired in January 2024. Dawgman reported that it had the memorandum: seven years and $54.075 million, signed on a Sunday in that window.",
    outcome: "new-hire",
    outcomeDetail:
      "Seven-year deal averaging about $7.725 million a season. He had made $3.25 million at Arizona in 2023, according to the same account. Washington had to pay Arizona a buyout; The Seattle Times later put that number at $5.5 million.",
    payLabel: "$54.075 million over 7 years",
    payDetail:
      "Dawgman/247Sports: a seven-year, $54.075 million memorandum, average $7.725 million. Huskies Wire later rounded the same deal to seven years and $54 million.",
    guaranteeAmount: null,
    guaranteeDetail:
      "The reports used here do not say what Washington would owe if it fired Fisch without cause. Later stories give the buyout Fisch would owe Washington if he left: $10 million, falling to $6 million on Jan. 9, 2026. That is his buyout, not the school’s guarantee, so it is not used as new guaranteed money.",
    agent: null,
    agentDetail:
      "The memorandum coverage used here does not name an agent. On3’s salary database lists one; that listing is not treated as confirmed in this row.",
    feeKind: "unknown",
    feeDetail:
      "No published dollar fee, and no published without-cause guarantee to take 4% of. The fee is unknown, not an estimate.",
    sources: [
      {
        label: "247Sports / Dawgman — memorandum of understanding",
        url: "https://247sports.com/college/washington/article/washington-huskies-uw-football-head-coach-jedd-fisch-contract-details-revealed-225503292/",
      },
      {
        label: "The Seattle Times — existing buyout if he left",
        url: "https://www.seattletimes.com/sports/washington-huskies-football/jedd-fisch-declines-comment-on-future-with-washington-huskies/",
      },
    ],
  },
  {
    id: "cignetti-indiana-2023",
    season: "2023-24",
    date: "2023-11-30",
    coach: "Curt Cignetti",
    role: "Head coach",
    cameFrom: "James Madison head coach",
    school: "Indiana",
    aliases: ["Hoosiers", "IU", "JMU"],
    rumor:
      "Indiana fired Tom Allen and, in late November 2023, hired James Madison’s Curt Cignetti. Peegs obtained the memorandum and published it the week of the hire: six years through Nov. 30, 2029.",
    outcome: "new-hire",
    outcomeDetail:
      "Base salary $500,000, plus outside income of $3.5 million in the first year and $100,000 more each year after that. First-year pay is $4 million. A separate October 2025 extension is its own row.",
    payLabel: "$4 million in year one",
    payDetail:
      "Outside income: $3.5 million, $3.6 million, $3.7 million, $3.8 million, $3.9 million, $4.0 million, plus $500,000 base each year. Salary over six years is $25.5 million. A $250,000 retention bonus each year is extra. Bowl seasons can also add years and raises. Those escalators are not in the fee math.",
    guaranteeAmount: 20_000_000,
    guaranteeDetail:
      "The memorandum uses a fixed without-cause schedule rather than a percent of remaining salary. If Indiana fired him on or before Nov. 30, 2024, it owed $20 million. That is the opening guarantee used here. The schedule then falls: $17 million, $14 million, $9 million, $6 million, $3 million.",
    agent: null,
    agentDetail: "The memorandum coverage used here does not name Cignetti’s agent.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of the $20 million opening without-cause amount, not 4% of the $25.5 million salary total.",
    sources: [
      {
        label: "247Sports / Peegs — 2023 memorandum",
        url: "https://247sports.com/college/indiana/article/indiana-football-coach-curt-cignetti-full-contract-and-salary-details-223038368/",
      },
    ],
  },
  {
    id: "belichick-unc-2024",
    season: "2024-25",
    date: "2024-12-11",
    coach: "Bill Belichick",
    role: "Head coach",
    cameFrom: null,
    school: "North Carolina",
    aliases: ["UNC", "Tar Heels"],
    rumor:
      "North Carolina pursued Bill Belichick while an NFL return was also in the air. ESPN, from public records and interviews, reported that Michael Lombardi contacted athletic director Bubba Cunningham on Nov. 12, 2024, that Belichick met UNC officials in New York on Dec. 5, and that he accepted on Dec. 11. He signed the formal contract on Jan. 22, 2025. The NFL job did not happen before that signature.",
    outcome: "new-hire",
    outcomeDetail:
      "Five years at $10 million a year, $50 million in all: $1 million base and $9 million supplemental, according to the contract UNC released. ESPN described the accepted deal as five years and $50 million.",
    payLabel: "$10 million a year",
    payDetail:
      "Reuters, on the released contract: $10 million a year, plus bonuses. The headline length is five years. Only the first three years are guaranteed.",
    guaranteeAmount: 30_000_000,
    guaranteeDetail:
      "The Athletic and CBS reported that only the first three years are guaranteed. Reuters reported that a without-cause firing in the last two years, beginning Jan. 1, 2028, pays him nothing. Three guaranteed years at $10 million is $30 million. His buyout if he leaves — $10 million before June 1, 2025, then $1 million — is what he would owe UNC, not money UNC guaranteed him. A $1.5 million annual sum ESPN described for Lombardi is general-manager pay, not an agent fee.",
    agent: null,
    agentDetail:
      "ESPN refers to Belichick’s agent during the negotiation and does not print the agent’s name. Lombardi is identified as a confidant who became UNC’s general manager, not as the agent of record.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar agent fee for this contract. The figure is 4% of the $30 million that is guaranteed, not 4% of the $50 million headline.",
    sources: [
      {
        label: "ESPN — how UNC closed the hire",
        url: "https://www.espn.com/college-football/story/_/id/44123456/bill-belichick-coaching-legend-north-carolina-scenes-hire",
      },
      {
        label: "AP — signed contract after the NFL rumors",
        url: "https://apnews.com/article/bill-belichick-unc-contract-767473c7fabc4f44b7648c353e3d21e7",
      },
      {
        label: "Reuters — $10 million a year, three years guaranteed",
        url: "https://www.reuters.com/sports/unc-releases-bill-belichick-contract-10m-year-plenty-extras-2025-01-23/",
      },
      {
        label: "The Athletic — three guaranteed years",
        url: "https://www.nytimes.com/athletic/5990758/2024/12/12/bill-belichick-contract-buyout/",
      },
    ],
  },
  {
    id: "kiffin-lsu-2025",
    season: "2025-26",
    date: "2025-11-30",
    coach: "Lane Kiffin",
    role: "Head coach",
    cameFrom: "Ole Miss head coach",
    school: "LSU",
    aliases: ["Tigers", "Louisiana State"],
    rumor:
      "Through November 2025 Kiffin was linked to LSU and Florida while Ole Miss tried to keep him. NOLA.com reported he also weighed a fourth, unnamed suitor. LSU hired him on Nov. 30, 2025. At his introductory press conference he said he had told his agent, Jimmy Sexton, not to show him the salary numbers and to show him the roster money instead.",
    outcome: "new-hire",
    outcomeDetail:
      "LSU’s term sheet runs from Nov. 30, 2025 through Dec. 31, 2032. Annualized pay is $400,000 in base salary plus $12.6 million supplemental, $13 million a year. Sportico and USA TODAY describe the deal as seven years and $91 million.",
    payLabel: "$91 million over 7 years",
    payDetail:
      "The term sheet’s annualized total is $13 million. Seven times $13 million is $91 million, the total Sportico and USA TODAY reported. The first contract year runs from the effective date through Dec. 31, 2026, so the cash calendar is not seven identical Jan. 1–Dec. 31 years. Postseason incentives, up to $4 million in a year, are extra.",
    guaranteeAmount: 72_800_000,
    guaranteeDetail:
      "The term sheet: if LSU fires him without cause, it pays 80 percent of the remaining base and supplemental salary, with no duty to mitigate and no offset for a new job. Sportico put that opening obligation at $72.8 million, which is 80 percent of $91 million. If he leaves for another head-coaching job, his buyout starts at $7 million and falls from there. That coach-side buyout is not the guarantee used here.",
    agent: "Jimmy Sexton (CAA)",
    agentDetail:
      "Kiffin named Jimmy Sexton at the LSU press conference. NOLA.com and Yahoo both reported the remark.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of the $72.8 million opening without-cause guarantee.",
    sources: [
      {
        label: "LSU term sheet (PDF)",
        url: "https://ath-ems.lsu.edu/prr/Contracts/Employment%20Contracts/Football/Archive/Lane%20Kiffin%20Term-Sheet%20-%2011.30.25.pdf",
      },
      {
        label: "Sportico — $91 million deal, $72.8 million opening buyout",
        url: "https://www.sportico.com/leagues/college-sports/2025/lsu-lane-kiffin-buyout-coaching-contract-1234877937/",
      },
      {
        label: "NOLA.com — the search, and Sexton",
        url: "https://www.nola.com/sports/lsu/how-lsu-hired-lane-kiffin-away-from-ole-miss/article_7841eec9-1c38-4843-b1bb-26869e98f334.html",
      },
      {
        label: "USA TODAY — seven years, $91 million",
        url: "https://www.usatoday.com/story/sports/ncaaf/sec/2025/12/01/lane-kiffin-lsu-football-contract-salary/87549750007/",
      },
    ],
  },
  {
    id: "kiffin-florida-2025",
    season: "2025-26",
    date: "2025-11-30",
    coach: "Lane Kiffin",
    role: "Head coach",
    cameFrom: "Ole Miss head coach",
    school: "Florida",
    aliases: ["Gators", "UF"],
    rumor:
      "Florida was in the same November 2025 sweep. Kiffin said at his LSU press conference that Florida was one of the schools whose offers he had asked Sexton not to show him. NOLA.com reported Florida among the programs he weighed.",
    outcome: "no-deal",
    outcomeDetail:
      "He signed with LSU on Nov. 30, 2025. Florida hired Jon Sumrall the same day. There is no Florida contract for Kiffin. His LSU deal is a separate row.",
    payLabel: "No new contract",
    payDetail:
      "No Florida salary was signed. Kiffin said the personal contracts he was shown, including Florida’s, were similar, and that the roster money was not. He did not publish Florida’s number, and neither did the stories used here.",
    guaranteeAmount: null,
    guaranteeDetail: "No Florida guarantee exists, because no Florida contract was signed.",
    agent: "Jimmy Sexton (CAA)",
    agentDetail:
      "Sexton was his agent during the sweep, which Kiffin said himself. The agent did not land a Florida contract.",
    feeKind: "none",
    feeDetail: "No Florida contract, so there is no Florida fee to report or estimate.",
    sources: [
      {
        label: "Yahoo — Kiffin names Florida and Sexton",
        url: "https://sports.yahoo.com/college-football/breaking-news/article/lane-kiffin-claims-he-doesnt-know-the-numbers-in-his-own-lsu-contract-in-first-press-conference-011138342.html",
      },
      {
        label: "NOLA.com — Florida was in the sweep",
        url: "https://www.nola.com/sports/lsu/how-lsu-hired-lane-kiffin-away-from-ole-miss/article_7841eec9-1c38-4843-b1bb-26869e98f334.html",
      },
    ],
  },
  {
    id: "sumrall-florida-2025",
    season: "2025-26",
    date: "2025-11-30",
    coach: "Jon Sumrall",
    role: "Head coach",
    cameFrom: "Tulane head coach",
    school: "Florida",
    aliases: ["Gators", "UF"],
    rumor:
      "Florida fired Billy Napier on Oct. 19, 2025. Tulane’s Jon Sumrall was linked to the opening and hired on Nov. 30, the day Kiffin chose LSU. ESPN’s carousel lists that hire.",
    outcome: "new-hire",
    outcomeDetail:
      "Sports Illustrated reported a six-year, $44.7 million contract through Dec. 31, 2031, an average of $7.45 million a year. Gator Country published the term sheet agreed on Nov. 30 and Dec. 1, 2025: $7.45 million in each contract year.",
    payLabel: "$44.7 million over 6 years",
    payDetail:
      "Six years at $7.45 million is $44.7 million. Gator Country’s year labels are messy on the later seasons; the annualized figure is $7.45 million in each year listed, which matches Sports Illustrated’s total. A staff pool of at least $16.3 million is separate.",
    guaranteeAmount: 31_290_000,
    guaranteeDetail:
      "Both accounts say a without-cause firing owes 70 percent of the remaining annualized compensation. Seventy percent of $44.7 million at the start is $31.29 million. The payout is subject to offset if he takes an NFL or Division I coaching or front-office job. The estimate does not subtract an offset.",
    agent: null,
    agentDetail: "The contract stories used here do not name Sumrall’s agent.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of the $31.29 million opening guarantee.",
    sources: [
      {
        label: "Sports Illustrated — six years, $44.7 million, 70%",
        url: "https://www.si.com/college/florida/football/florida-gators-hc-jon-sumrall-contract-details-01kbe089esdx",
      },
      {
        label: "Gator Country — term sheet",
        url: "https://www.gatorcountry.com/feature/jon-sumralls-contract-details/",
      },
      {
        label: "ESPN — 2025 carousel hire",
        url: "https://www.espn.com/college-football/story/_/id/46615017/2025-college-football-coaching-carousel-firings-hirings",
      },
    ],
  },
  {
    id: "campbell-penn-state-2025",
    season: "2025-26",
    date: "2025-12-08",
    coach: "Matt Campbell",
    role: "Head coach",
    cameFrom: "Iowa State head coach",
    school: "Penn State",
    aliases: ["Nittany Lions"],
    rumor:
      "Penn State fired James Franklin on Oct. 12, 2025. The search ended with Iowa State’s Matt Campbell. On3 reported the board’s compensation committee approved the deal on Monday, Dec. 8, 2025. ESPN lists the hire as Dec. 5.",
    outcome: "new-hire",
    outcomeDetail:
      "On3: eight years, with $70.5 million described as guaranteed money, plus $1 million annual retention bonuses. If Penn State fires him, it pays 100 percent of remaining guaranteed compensation, subject to mitigation.",
    payLabel: "$70.5 million guaranteed",
    payDetail:
      "On3 states “$70.5 million in guaranteed money over eight years,” and also prints a year-by-year list from 2026 through 2033 ($8 million, $8.25 million, $8.5 million, $9 million, $9 million, $9.5 million, $9.5 million, $9.5 million) that adds to $71.25 million. The estimate uses the article’s stated $70.5 million, not the higher sum. Retention bonuses are described as additional and are not included.",
    guaranteeAmount: 70_500_000,
    guaranteeDetail:
      "The same On3 report says a university termination pays 100 percent of guaranteed compensation for the rest of the term, subject to mitigation. The guaranteed total it states is $70.5 million.",
    agent: null,
    agentDetail: "The contract story used here does not name Campbell’s agent.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this contract. The figure is 4% of the stated $70.5 million guarantee. It is not 4% of the $71.25 million salary list, and it is not reduced for mitigation.",
    sources: [
      {
        label: "On3 — board approval and guarantee",
        url: "https://www.on3.com/teams/penn-state-nittany-lions/news/how-much-is-matt-campbell-making-to-coach-penn-state-contract-details-bonuses-and-buyout-info-revealed/",
      },
      {
        label: "ESPN — hired from Iowa State",
        url: "https://www.espn.com/college-football/story/_/id/46615017/2025-college-football-coaching-carousel-firings-hirings",
      },
    ],
  },
  {
    id: "cignetti-indiana-2025",
    season: "2025-26",
    date: "2025-10-16",
    coach: "Curt Cignetti",
    role: "Head coach",
    cameFrom: null,
    school: "Indiana",
    aliases: ["Hoosiers", "IU", "Penn State", "Florida"],
    rumor:
      "James Franklin was fired at Penn State on Oct. 12, 2025. Four days later Indiana announced a new eight-year contract for Cignetti. CBS Sports reported he was rebuffing interest from Penn State and Florida. The 2023 Indiana hire is a separate row.",
    outcome: "extension",
    outcomeDetail:
      "Indiana’s release: eight years through Nov. 30, 2033, average annual compensation about $11.6 million. The term starts Dec. 1, 2025. CBS: base salary $500,000, outside income of $9.65 million in the first year, rising $100,000 a year, plus a $1 million retention bonus that becomes $1.25 million in 2029.",
    payLabel: "$93.25 million, fully guaranteed",
    payDetail:
      "ESPN’s Adam Rittenberg, quoted by Sports Illustrated: a without-cause firing guarantees $93.25 million. That lines up with eight years of $500,000 base ($4 million), outside income from $9.65 million to $10.35 million ($80 million), retention of $1 million and then $1.25 million ($9 million), and the $250,000 signing bonus on the Peegs memorandum. The school’s “about $11.6 million” average is the round public figure; $11.6 million times 8 is $92.8 million.",
    guaranteeAmount: 93_250_000,
    guaranteeDetail:
      "Peegs reported the memorandum pays 100 percent of base, outside income, and retention bonuses through Nov. 30, 2033 if Indiana fires him without cause. Rittenberg’s number for that guarantee is $93.25 million. CBS notes offset: a later coaching job reduces what Indiana owes. The estimate does not subtract an offset. His buyout if he leaves starts at $15 million and is not the figure used here.",
    agent: null,
    agentDetail: "The school release and the contract stories used here do not name his agent.",
    feeKind: "estimate",
    feeDetail:
      "No outlet published a dollar fee for this extension. The figure is 4% of the $93.25 million ESPN reported as fully guaranteed.",
    sources: [
      {
        label: "Indiana Athletics — eight-year agreement",
        url: "https://iuhoosiers.com/news/2025/10/16/indiana-university-and-football-coach-curt-cignetti-agree-to-new-eight-year-contract-through-2033",
      },
      {
        label: "CBS Sports — structure, and Penn State and Florida interest",
        url: "https://www.cbssports.com/college-football/news/curt-cignetti-contract-buyout-salary-bonuses-indiana-hoosiers-coach/",
      },
      {
        label: "Sports Illustrated — Rittenberg’s $93.25 million guarantee",
        url: "https://www.si.com/fannation/college/cfb-hq/curt-cignetti-new-buyout-wont-scare-off-potential-suitors-penn-state-indiana-hoosiers",
      },
      {
        label: "247Sports / Peegs — memorandum",
        url: "https://247sports.com/college/indiana/article/the-full-memorandum-of-understanding-for-indiana-football-coach-curt-cignettis-93-million-contract-extension-257987253/",
      },
    ],
  },
  {
    id: "drinkwitz-missouri-2025",
    season: "2025-26",
    date: "2025-11-27",
    coach: "Eli Drinkwitz",
    role: "Head coach",
    cameFrom: null,
    school: "Missouri",
    aliases: ["Mizzou", "Tigers", "Eliah Drinkwitz"],
    rumor:
      "As the LSU, Florida, and Penn State jobs were open, Drinkwitz was a name on those searches. Yahoo reported he had been considered for all three, and that Missouri redid his contract on Nov. 27, 2025, before Kiffin chose. The Washington Post later called him the backup candidate at LSU and Florida.",
    outcome: "extension",
    outcomeDetail:
      "Missouri Athletics: a new six-year contract averaging $10.75 million, through the 2031 season, approved by the Board of Curators. It was his second extension of 2025. A July deal had run through 2029.",
    payLabel: "$10.75 million average",
    payDetail:
      "Six times $10.75 million is $64.5 million if the average holds every year. The school did not publish a year-by-year schedule in the announcement. Yahoo, citing ESPN, rounded the same deal to about $10.7 million a year. USA TODAY had his 2025 pay, before this extension, at $9 million.",
    guaranteeAmount: null,
    guaranteeDetail:
      "The school release does not say what Missouri would owe if it fired him without cause. Without that figure, this page does not invent a guarantee and does not estimate a fee.",
    agent: "Clint Dowdle (WME)",
    agentDetail:
      "The Washington Post, Dec. 23, 2025, identified Dowdle as Drinkwitz’s agent while describing the LSU and Florida searches.",
    feeKind: "unknown",
    feeDetail:
      "No published dollar fee, and no published new guaranteed amount to take 4% of. Pay is known. The fee is unknown.",
    sources: [
      {
        label: "Missouri Athletics — six years, $10.75 million average",
        url: "https://mutigers.com/news/2025/11/27/mizzou-athletics-announces-new-contract-for-head-football-coach-eliah-drinkwitz",
      },
      {
        label: "Yahoo — linked to Florida, LSU, and Penn State",
        url: "https://sports.yahoo.com/college-football/breaking-news/article/missouri-coach-eli-drinkwitz-agrees-to-new-contract-extension-ahead-of-lane-kiffins-decision-to-stay-at-or-leave-ole-miss-153226418.html",
      },
      {
        label: "Washington Post — Dowdle represents Drinkwitz",
        url: "https://www.washingtonpost.com/sports/2025/12/23/clint-dowdle-jimmy-sexton-college-football/",
      },
    ],
  },
  {
    id: "golding-ole-miss-2025",
    season: "2025-26",
    date: "2025-11-30",
    coach: "Pete Golding",
    role: "Head coach",
    cameFrom: "Ole Miss defensive coordinator",
    school: "Ole Miss",
    aliases: ["Mississippi", "Rebels"],
    rumor:
      "Kiffin’s exit on Nov. 30, 2025 left Ole Miss without a head coach in the middle of a playoff season. The school promoted defensive coordinator Pete Golding. Sports Illustrated, citing a term sheet reporter Michael Katz said he received on Dec. 10, 2025, published the pay scale.",
    outcome: "new-hire",
    outcomeDetail:
      "Five seasons: $6.8 million, $6.9 million, $7.0 million, $7.1 million, and $7.2 million. ESPN’s carousel records the promotion from the coordinator job.",
    payLabel: "$35 million over 5 years",
    payDetail:
      "The five annual figures sum to $35 million. Sports Illustrated presented them as the term sheet. Incentives are not included because they were not in that list.",
    guaranteeAmount: null,
    guaranteeDetail:
      "The term-sheet account does not say what Ole Miss would owe if it fired Golding without cause. The fee is not estimated.",
    agent: null,
    agentDetail: "The term-sheet story does not name Golding’s agent.",
    feeKind: "unknown",
    feeDetail:
      "No published dollar fee, and no published guarantee to take 4% of. The fee is unknown.",
    sources: [
      {
        label: "Sports Illustrated — term-sheet salaries",
        url: "https://www.si.com/college/olemiss/football/comparing-pete-golding-s-ole-miss-contract-to-lane-kiffin-s-deal-with-the-lsu-tigers-01kcaeyw8yxz",
      },
      {
        label: "ESPN — promoted when Kiffin left",
        url: "https://www.espn.com/college-football/story/_/id/46615017/2025-college-football-coaching-carousel-firings-hirings",
      },
    ],
  },
  {
    id: "fisch-ucla-2025",
    season: "2025-26",
    date: "2025-12-06",
    coach: "Jedd Fisch",
    role: "Head coach",
    cameFrom: null,
    school: "UCLA",
    aliases: ["Bruins"],
    rumor:
      "UCLA fired DeShaun Foster on Sept. 14, 2025. The Seattle Times reported that On3’s Pete Nakos linked Fisch to that opening on Oct. 9. UCLA Wire still had him in the mix in November, alongside James Madison’s Bob Chesney.",
    outcome: "no-deal",
    outcomeDetail:
      "UCLA hired Chesney on Dec. 6, 2025. Fisch did not get the job. His January 2024 Washington contract is a separate row. This row does not cover later rumors, including Michigan after Sherrone Moore was fired.",
    payLabel: "No new contract",
    payDetail: "No UCLA contract was signed, so there is no new UCLA pay figure.",
    guaranteeAmount: null,
    guaranteeDetail: "No new guaranteed money. UCLA’s deal went to Chesney, and that contract is not this row.",
    agent: null,
    agentDetail: "Not shown. See the Washington hire row.",
    feeKind: "none",
    feeDetail: "No UCLA contract, so there is no fee to report or estimate.",
    sources: [
      {
        label: "The Seattle Times — linked to UCLA in October",
        url: "https://www.seattletimes.com/sports/washington-huskies-football/jedd-fisch-declines-comment-on-future-with-washington-huskies/",
      },
      {
        label: "UCLA Athletics — Bob Chesney hired Dec. 6, 2025",
        url: "https://uclabruins.com/news/2025/12/06/bob-chesney-named-head-coach-of-ucla-football",
      },
      {
        label: "AP — UCLA hires Chesney",
        url: "https://apnews.com/article/ucla-bob-chesney-8795bdea4945f4347364a24fb4b5ca11",
      },
    ],
  },
  {
    id: "fisch-florida-2025",
    season: "2025-26",
    date: "2025-11-30",
    coach: "Jedd Fisch",
    role: "Head coach",
    cameFrom: null,
    school: "Florida",
    aliases: ["Gators", "UF"],
    rumor:
      "Fisch is a Florida alumnus, and The Seattle Times reported he was linked to the Gators after Billy Napier was fired on Oct. 19, 2025. The paper called Florida the likeliest job that could pull him out of Washington.",
    outcome: "no-deal",
    outcomeDetail:
      "Florida hired Jon Sumrall on Nov. 30, 2025. The Seattle Times wrote that day that the hire took Florida off the board and that Fisch’s roster looked likely to stay for 2026. No new Washington contract appears in that reporting. On3 quoted him on Dec. 13, 2025 saying he expected to be at Washington in 2026.",
    payLabel: "No new contract",
    payDetail:
      "No Florida salary was signed. His Washington pay remains the January 2024 contract on the other row.",
    guaranteeAmount: null,
    guaranteeDetail: "No new guaranteed money followed the Florida rumor.",
    agent: null,
    agentDetail: "Not shown. See the Washington hire row.",
    feeKind: "none",
    feeDetail: "No new contract from this rumor, so there is no fee to report or estimate.",
    sources: [
      {
        label: "The Seattle Times — Florida link ends when Sumrall is hired",
        url: "https://www.seattletimes.com/sports/washington-huskies-football/with-jedd-fischs-future-becoming-clear-uw-huskies-look-toward-2026/",
      },
      {
        label: "On3 — Fisch says he expects to stay for 2026",
        url: "https://www.on3.com/news/jedd-fisch-addresses-future-washington-i-expect-to-be-here-2026/",
      },
    ],
  },
];

/**
 * Openings named in each row's rumor. A new hire or a no-deal uses the job
 * that row is about. An extension uses the other school's vacancy, because
 * the coach's own seat was not open. Several schools are listed only when
 * the rumor names more than one. An empty list means no opening is known.
 */
const openingsById: Record<string, Opening[]> = {
  "deboer-alabama-2024": [{ school: "Alabama", role: "Head coach" }],
  "norvell-fsu-2024": [{ school: "Alabama", role: "Head coach" }],
  "sarkisian-texas-2024": [{ school: "Alabama", role: "Head coach" }],
  "lanning-alabama-2024": [{ school: "Alabama", role: "Head coach" }],
  "elko-tamu-2023": [{ school: "Texas A&M", role: "Head coach" }],
  "smith-msu-2023": [{ school: "Michigan State", role: "Head coach" }],
  "moore-michigan-2024": [{ school: "Michigan", role: "Head coach" }],
  "fisch-washington-2024": [{ school: "Washington", role: "Head coach" }],
  "cignetti-indiana-2023": [{ school: "Indiana", role: "Head coach" }],
  "belichick-unc-2024": [{ school: "North Carolina", role: "Head coach" }],
  "kiffin-lsu-2025": [{ school: "LSU", role: "Head coach" }],
  "kiffin-florida-2025": [{ school: "Florida", role: "Head coach" }],
  "sumrall-florida-2025": [{ school: "Florida", role: "Head coach" }],
  "campbell-penn-state-2025": [{ school: "Penn State", role: "Head coach" }],
  "cignetti-indiana-2025": [{ school: "Penn State", role: "Head coach" }],
  "drinkwitz-missouri-2025": [
    { school: "LSU", role: "Head coach" },
    { school: "Florida", role: "Head coach" },
    { school: "Penn State", role: "Head coach" },
  ],
  "golding-ole-miss-2025": [{ school: "Ole Miss", role: "Head coach" }],
  "fisch-ucla-2025": [{ school: "UCLA", role: "Head coach" }],
  "fisch-florida-2025": [{ school: "Florida", role: "Head coach" }],
};

/**
 * Contract totals already written on the row. A yearly rate or an average is
 * not a total, so those rows stay null even when the pay label shows a number.
 */
const payAmountById: Record<string, number | null> = {
  "deboer-alabama-2024": 87_000_000,
  "norvell-fsu-2024": 84_200_000,
  "sarkisian-texas-2024": 74_200_000,
  "lanning-alabama-2024": null,
  "elko-tamu-2023": 42_000_000,
  "smith-msu-2023": 52_850_000,
  "moore-michigan-2024": 28_622_220.88,
  "fisch-washington-2024": 54_075_000,
  "cignetti-indiana-2023": 25_500_000,
  "belichick-unc-2024": 50_000_000,
  "kiffin-lsu-2025": 91_000_000,
  "kiffin-florida-2025": null,
  "sumrall-florida-2025": 44_700_000,
  "campbell-penn-state-2025": 70_500_000,
  "cignetti-indiana-2025": 93_250_000,
  "drinkwitz-missouri-2025": null,
  "golding-ole-miss-2025": 35_000_000,
  "fisch-ucla-2025": null,
  "fisch-florida-2025": null,
};

function build(row: ChainInput): Chain {
  if (!(row.id in openingsById)) {
    throw new Error(`No opening record on ${row.id}`);
  }
  if (!(row.id in payAmountById)) {
    throw new Error(`No pay total record on ${row.id}`);
  }
  const openings = openingsById[row.id];
  const payAmount = payAmountById[row.id];
  for (const opening of openings) {
    if (opening.school.trim() === "" || opening.role.trim() === "") {
      throw new Error(`Blank opening on ${row.id}`);
    }
  }
  const search = [
    row.coach,
    row.school,
    row.cameFrom ?? "",
    row.agent ?? "",
    ...row.aliases,
    ...openings.flatMap((opening) => [opening.school, opening.role]),
  ]
    .join(" ")
    .toLowerCase();
  return { ...row, openings, payAmount, search };
}

export const chains: Chain[] = rows.map(build);

const seasons = new Set<Season>(["2023-24", "2024-25", "2025-26"]);

for (const id of Object.keys(openingsById)) {
  if (!chains.some((chain) => chain.id === id)) {
    throw new Error(`Opening record for an unknown row: ${id}`);
  }
}

for (const chain of chains) {
  if (!seasons.has(chain.season)) {
    throw new Error(`Bad season on ${chain.id}`);
  }
  if (chain.sources.length === 0) {
    throw new Error(`No sources on ${chain.id}`);
  }
  if (chain.feeKind === "estimate") {
    if (chain.guaranteeAmount == null) {
      throw new Error(`Estimate without guarantee on ${chain.id}`);
    }
    if (estimateFee(chain.guaranteeAmount) !== Math.round(chain.guaranteeAmount * ESTIMATE_RATE)) {
      throw new Error(`Fee math drifted on ${chain.id}`);
    }
  }
  if (chain.feeKind === "reported" && (chain.reportedAmount == null || chain.sources.length === 0)) {
    throw new Error(`Reported fee needs a published amount and a source on ${chain.id}`);
  }
  if (chain.feeKind !== "reported" && chain.reportedAmount != null) {
    throw new Error(`Only a reported fee can carry reportedAmount: ${chain.id}`);
  }
  if (chain.feeKind === "none" && chain.guaranteeAmount != null) {
    throw new Error(`No-deal row should not carry new guaranteed money: ${chain.id}`);
  }
  if (chain.payLabel === "No new contract" && chain.payAmount != null) {
    throw new Error(`No-contract row cannot carry a pay total: ${chain.id}`);
  }
  if (chain.payAmount != null && !(chain.payAmount > 0)) {
    throw new Error(`Pay total must be a positive figure: ${chain.id}`);
  }
  if (!(chain.id in payAmountById)) {
    throw new Error(`Missing pay total record: ${chain.id}`);
  }
}

export const seasonsInData: Season[] = ["2023-24", "2024-25", "2025-26"];

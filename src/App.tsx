import { useMemo, useState, type ReactNode } from "react";
import { chains, seasonsInData, type Chain, type FeeKind, type Opening, type Outcome, type Season } from "./data/chains";
import { ESTIMATE_RATE, estimateFee, formatDate, formatMoney } from "./format";

type SeasonFilter = Season | "all";
type OutcomeFilter = Outcome | "all";
type AgentFilter = "all" | "unknown" | (string & {});

const OUTCOME_LABEL: Record<Outcome, string> = {
  "new-hire": "New hire",
  extension: "Extension",
  "no-deal": "No deal",
};

const FEE_WORD: Record<FeeKind, string> = {
  reported: "Reported",
  estimate: "Estimate",
  unknown: "Unknown",
  none: "No fee",
};

function feeAmount(chain: Chain): number | null {
  if (chain.feeKind === "estimate" && chain.guaranteeAmount != null) {
    return estimateFee(chain.guaranteeAmount);
  }
  if (chain.feeKind === "reported" && chain.reportedAmount != null) {
    return chain.reportedAmount;
  }
  return null;
}

function feeText(chain: Chain): string {
  const amount = feeAmount(chain);
  if (amount != null) return formatMoney(amount);
  return FEE_WORD[chain.feeKind];
}

const agentNames = [...new Set(chains.flatMap((chain) => (chain.agent ? [chain.agent] : [])))].sort((a, b) =>
  a.localeCompare(b),
);

export function App() {
  const [season, setSeason] = useState<SeasonFilter>("all");
  const [outcome, setOutcome] = useState<OutcomeFilter>("all");
  const [agent, setAgent] = useState<AgentFilter>("all");
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<string[]>([]);

  const counts = useMemo(() => {
    return {
      total: chains.length,
      estimate: chains.filter((chain) => chain.feeKind === "estimate").length,
      reported: chains.filter((chain) => chain.feeKind === "reported").length,
      unknown: chains.filter((chain) => chain.feeKind === "unknown").length,
      none: chains.filter((chain) => chain.feeKind === "none").length,
    };
  }, []);

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return chains.filter((chain) => {
      if (season !== "all" && chain.season !== season) return false;
      if (outcome !== "all" && chain.outcome !== outcome) return false;
      if (agent === "unknown" && chain.agent != null) return false;
      if (agent !== "all" && agent !== "unknown" && chain.agent !== agent) return false;
      if (needle && !chain.search.includes(needle)) return false;
      return true;
    });
  }, [season, outcome, agent, query]);

  const filtersActive = season !== "all" || outcome !== "all" || agent !== "all" || query.trim() !== "";

  function toggle(id: string) {
    setOpenIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function reset() {
    setSeason("all");
    setOutcome("all");
    setAgent("all");
    setQuery("");
  }

  return (
    <div className="page">
      <header className="mast">
        <p className="kicker">Public record · FBS head coaches and coordinators</p>
        <h1>Coach Poach Tracker</h1>
        <p className="dek">
          Coaching rumors, and the contract that followed. Cycles after the 2023, 2024, and 2025 seasons.
          A sample of sourced chains, not every job.
        </p>
        <div className="rule-box">
          <p>
            <strong>Fee rule.</strong> A dollar figure is marked <span className="chip chip-reported">Reported</span> only
            when a school document or a news outlet published that fee for the contract. Otherwise the default is an{" "}
            <span className="chip chip-estimate">Estimate</span>: <strong>{Math.round(ESTIMATE_RATE * 100)}% of new
            guaranteed money</strong>. New guaranteed money is what the school owed if it fired the coach without cause
            when the deal started, using the buyout terms in the sources. If that guarantee was not published, the fee
            is <span className="chip chip-unknown">Unknown</span>. If the rumor produced no new contract, the fee is{" "}
            <span className="chip chip-none">No fee</span>. An estimate is never presented as a reported fee.
          </p>
        </div>
      </header>

      <section className="stats" aria-label="This set">
        <Stat value={counts.total} label="Chains" />
        <Stat value={counts.estimate} label="Estimates" />
        <Stat value={counts.reported} label="Reported fees" />
        <Stat value={counts.unknown} label="Unknown fees" />
        <Stat value={counts.none} label="No new contract" />
      </section>

      <div className="filters">
        <label>
          Season
          <select value={season} onChange={(event) => setSeason(event.target.value as SeasonFilter)} data-testid="season">
            <option value="all">All seasons</option>
            {seasonsInData.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Outcome
          <select
            value={outcome}
            onChange={(event) => setOutcome(event.target.value as OutcomeFilter)}
            data-testid="outcome"
          >
            <option value="all">All outcomes</option>
            <option value="new-hire">New hire</option>
            <option value="extension">Extension</option>
            <option value="no-deal">No deal</option>
          </select>
        </label>
        <label>
          Agent
          <select value={agent} onChange={(event) => setAgent(event.target.value)} data-testid="agent">
            <option value="all">All agents</option>
            {agentNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
            <option value="unknown">Unknown</option>
          </select>
        </label>
        <label className="search-label">
          School or coach
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search school or coach"
            data-testid="search"
            autoComplete="off"
          />
        </label>
        {filtersActive ? (
          <button type="button" className="reset" onClick={reset}>
            Clear filters
          </button>
        ) : null}
      </div>

      <p className="showing" role="status">
        Showing {shown.length} of {chains.length}
        {shown.length === 0 ? ". Nothing matches these filters." : "."}
      </p>

      {shown.length === 0 ? (
        <div className="empty" data-testid="empty">
          <h2>No chains match</h2>
          <p>
            No row has this season, outcome, agent, and name. Unknown agents, unknown fees, and no-deal rows stay in
            the list when they fit the filters. Clear the filters to see the full set.
          </p>
          <button type="button" onClick={reset}>
            Show all chains
          </button>
        </div>
      ) : (
        <div className="sheet">
          <div className="cols head" aria-hidden="true">
            <span>Coach and job</span>
            <span>Opening</span>
            <span>Season</span>
            <span>Outcome</span>
            <span>Pay</span>
            <span>Agent</span>
            <span>Fee</span>
          </div>
          <ul className="rows">
            {shown.map((chain) => {
              const open = openIds.includes(chain.id);
              const panelId = `${chain.id}-panel`;
              return (
                <li key={chain.id} className={`entry outcome-${chain.outcome}`} data-testid="row" data-fee-kind={chain.feeKind}>
                  <button
                    type="button"
                    className="cols row-button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggle(chain.id)}
                  >
                    <span className="who">
                      <span className="coach">{chain.coach}</span>
                      <span className="meta">
                        {chain.school}
                        <span aria-hidden="true"> · </span>
                        {chain.role}
                        {chain.cameFrom && /coordinator/i.test(chain.cameFrom) ? ` · was ${chain.cameFrom}` : ""}
                        <span aria-hidden="true"> · </span>
                        {formatDate(chain.date)}
                      </span>
                    </span>
                    <span className="cell opening-cell" data-testid="opening">
                      <span className="k">Opening</span>
                      <OpeningLine openings={chain.openings} />
                    </span>
                    <span className="cell">
                      <span className="k">Season</span>
                      {chain.season}
                    </span>
                    <span className="cell">
                      <span className="k">Outcome</span>
                      <span className={`pill pill-${chain.outcome}`}>{OUTCOME_LABEL[chain.outcome]}</span>
                    </span>
                    <span className="cell">
                      <span className="k">Pay</span>
                      <span className={chain.payLabel === "No new contract" ? "muted-value" : undefined}>{chain.payLabel}</span>
                    </span>
                    <span className="cell">
                      <span className="k">Agent</span>
                      {chain.agent ?? <span className="muted-value">Unknown</span>}
                    </span>
                    <span className="cell fee-cell">
                      <span className="k">Fee</span>
                      <span className="fee-line">
                        {feeAmount(chain) != null ? <span className="money">{feeText(chain)}</span> : null}
                        <span className={`chip chip-${chain.feeKind}`}>{FEE_WORD[chain.feeKind]}</span>
                        <span className="chevron" aria-hidden="true">
                          {open ? "Close" : "Open"}
                        </span>
                      </span>
                    </span>
                  </button>
                  {open ? <Detail chain={chain} id={panelId} /> : null}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <Totals shown={shown} />

      <footer className="colophon">
        <p>
          Figures on a row follow that row’s sources. USA TODAY’s public coach-pay database is the usual cross-check
          for annual pay:{" "}
          <a href="https://sportsdata.usatoday.com/ncaa/salaries/football/coach">USA TODAY coach salary database</a>
          . Estimates are 4% of the opening without-cause guarantee and are not a record of money an agent received.
          Where a source allows the school to offset or mitigate, the estimate does not subtract that.
        </p>
      </footer>
    </div>
  );
}

function onRows(count: number, total: number): string {
  if (count === total && total === 1) return "On the 1 row";
  if (count === total) return `On all ${total} rows`;
  return `On ${count} of ${total} rows`;
}

function Totals({ shown }: { shown: Chain[] }) {
  let paySum = 0;
  let payCount = 0;
  let reportedSum = 0;
  let reportedCount = 0;
  let estimatedSum = 0;
  let estimatedCount = 0;

  for (const chain of shown) {
    if (chain.payAmount != null) {
      paySum += chain.payAmount;
      payCount += 1;
    }
    const amount = feeAmount(chain);
    if (amount == null) continue;
    if (chain.feeKind === "reported") {
      reportedSum += amount;
      reportedCount += 1;
    } else if (chain.feeKind === "estimate") {
      estimatedSum += amount;
      estimatedCount += 1;
    }
  }

  return (
    <section className="totals" aria-label="Totals for the rows shown" data-testid="totals">
      <h2>Totals</h2>
      <p>
        Added from the rows that match the filters. Coach pay uses a contract total only when the row states one.
        Reported fees and estimates stay in separate totals.
      </p>
      <div className="total-grid">
        <div className="total-item" data-testid="total-rows">
          <p className="total-label">Rows</p>
          <p className="total-value">{shown.length}</p>
        </div>
        {payCount > 0 ? (
          <div className="total-item" data-testid="total-pay">
            <p className="total-label">Coach pay</p>
            <p className="total-value">{formatMoney(paySum)}</p>
            <p className="total-note">{onRows(payCount, shown.length)} with a stated contract total.</p>
          </div>
        ) : null}
        {reportedCount > 0 ? (
          <div className="total-item" data-testid="total-reported">
            <p className="total-label">Reported fees</p>
            <p className="total-value">
              {formatMoney(reportedSum)} <span className="chip chip-reported">Reported</span>
            </p>
            <p className="total-note">{onRows(reportedCount, shown.length)} with a published fee.</p>
          </div>
        ) : null}
        {estimatedCount > 0 ? (
          <div className="total-item" data-testid="total-estimated">
            <p className="total-label">Estimated fees</p>
            <p className="total-value">
              {formatMoney(estimatedSum)} <span className="chip chip-estimate">Estimate</span>
            </p>
            <p className="total-note">{onRows(estimatedCount, shown.length)} using the 4% estimate.</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="stat">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function Detail({ chain, id }: { chain: Chain; id: string }) {
  const amount = feeAmount(chain);
  return (
    <div className="detail" id={id} data-testid="detail">
      <div className={`fee-banner fee-banner-${chain.feeKind}`}>
        <p className="banner-kicker">{FEE_WORD[chain.feeKind]}</p>
        {chain.feeKind === "estimate" && chain.guaranteeAmount != null && amount != null ? (
          <p className="formula" data-testid="formula">
            4% × {formatMoney(chain.guaranteeAmount)} new guaranteed money = {formatMoney(amount)}
          </p>
        ) : null}
        {chain.feeKind === "reported" && amount != null ? (
          <p className="formula">{formatMoney(amount)} was published for this contract. This is not an estimate.</p>
        ) : null}
        {chain.feeKind === "unknown" ? (
          <p className="formula">No estimate. The without-cause guarantee was not published, so 4% is not applied.</p>
        ) : null}
        {chain.feeKind === "none" ? (
          <p className="formula">No new contract followed this rumor, so there is no commission to report or estimate.</p>
        ) : null}
        <p>{chain.feeDetail}</p>
      </div>
      <div className="facts">
        <Fact title="Opening">
          <OpeningLine openings={chain.openings} />
        </Fact>
        <Fact title="Rumor">{chain.rumor}</Fact>
        <Fact title="Outcome">{chain.outcomeDetail}</Fact>
        <Fact title="Coach pay">{chain.payDetail}</Fact>
        <Fact title="New guaranteed money">
          {chain.guaranteeAmount != null ? <strong>{formatMoney(chain.guaranteeAmount)}. </strong> : <strong>Unknown. </strong>}
          {chain.guaranteeDetail}
        </Fact>
        <Fact title="Agent">
          {chain.agent ? <strong>{chain.agent}. </strong> : <strong>Unknown. </strong>}
          {chain.agentDetail}
        </Fact>
      </div>
      <h3>Sources</h3>
      <ul className="sources">
        {chain.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function OpeningLine({ openings }: { openings: Opening[] }) {
  if (openings.length === 0) {
    return <span className="muted-value">No opening is known</span>;
  }
  return (
    <span className="opening-list">
      {openings.map((opening) => (
        <span key={`${opening.school}-${opening.role}`}>
          {opening.school}
          <span aria-hidden="true"> · </span>
          {opening.role}
        </span>
      ))}
    </span>
  );
}

function Fact({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      <p>{children}</p>
    </section>
  );
}

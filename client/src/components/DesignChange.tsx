// Editorial study, not a capture of a product session. Both drawings share a scale.
function PlanCrop({ proposed }: { proposed: boolean }) {
  const wall = proposed ? 215 : 185;
  return (
    <figure className="study-plate">
      <figcaption>
        <span>{proposed ? "B / Proposed" : "A / Original"}</span>
        <span>Plan detail</span>
      </figcaption>
      <svg
        viewBox="0 0 320 175"
        role="img"
        aria-label={
          proposed
            ? "Proposed plan: the dividing wall shifts towards the dining room, leaving more space in the living room."
            : "Original plan: living room on the left, dining room on the right."
        }
      >
        <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".5">
          <path d="M12 25h12m-6-6v12m278-6h12m-6-6v12M12 145h12m-6-6v12m278-6h12m-6-6v12" />
          <rect x="42" y="53" width="28" height="62" rx="3" />
          <path d="M49 54v60m0-31h20" />
          <rect x="245" y="62" width="28" height="37" rx="7" />
          <path d="M252 58v-3h14v3m-14 45v3h14v-3" />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="4">
          <path d="M30 38H290v88H30z" />
          <path
            d={`M${wall} 38v55m0 25v8`}
            stroke={proposed ? "var(--revision)" : "currentColor"}
          />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth=".9">
          <path d={`M${wall} 118h-25a25 25 0 0 1 25-25`} />
          <path d="M55 36h52v4H55zm186 0h32v4h-32z" fill="var(--sheet)" />
          <path
            d={`M30 136v13m${wall - 30} -13v13M30 143h${wall - 30}m-${wall - 34} -3l-7 6m${wall - 27} -6l-7 6`}
          />
        </g>
        {proposed && (
          <path
            d="M185 42v80"
            stroke="var(--revision)"
            strokeDasharray="3 4"
            opacity=".65"
          />
        )}
        <g fill="currentColor" fontSize="10" fontFamily="monospace">
          <text x="86" y="84">
            LIVING
          </text>
          <text x="236" y="115">
            DINING
          </text>
          <text
            x={(wall + 30) / 2}
            y="162"
            textAnchor="middle"
            fill={proposed ? "var(--revision)" : "currentColor"}
          >
            {proposed ? "WIDER LIVING ROOM" : "LIVING ROOM WIDTH"}
          </text>
        </g>
      </svg>
    </figure>
  );
}

export default function DesignChange() {
  return (
    <section
      className="change-study container"
      id="thesis"
      tabIndex={-1}
      aria-labelledby="change-heading"
    >
      <div className="study-label">
        <span>01 / Design change</span>
        <span>Illustrative study</span>
      </div>
      <div className="study-heading" id="architecture">
        <h2 id="change-heading">Make room for living.</h2>
        <p>
          “Could we widen the living room without changing the outside walls?”
        </p>
      </div>
      <div className="study-drawings">
        <PlanCrop proposed={false} />
        <PlanCrop proposed />
      </div>
      <div className="study-notes">
        <div>
          <strong>01 / Ask</strong>
          <p>Keep the footprint. Give the living room more width.</p>
        </div>
        <div>
          <strong>02 / Review</strong>
          <p>
            The AI could suggest moving the dividing wall. Check the dining
            space you would give up.
          </p>
        </div>
        <div>
          <strong>03 / Decide</strong>
          <p>
            You decide. If you accept, the plan shows a wider living room, with
            more floor finish there and less in dining.
          </p>
        </div>
      </div>
      <p className="study-caption">
        Illustration of a design decision, not a recorded beta result.
      </p>
    </section>
  );
}

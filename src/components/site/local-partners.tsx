import Image from "next/image";

export function LocalPartners() {
  return (
    <section className="partners" id="local-partners" aria-labelledby="partners-title">
      <div className="partners-inner">
        <div className="partners-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Local partners
          </span>
          <h2 id="partners-title" className="partners-title">
            Proud to support Teen Challenge Queensland.
          </h2>
          <p className="partners-text">
            We believe in giving back to the community we work in. WSI Cleaning
            is a proud supporter of Teen Challenge Queensland, helping
            restore hope and rebuild lives across Queensland.
          </p>
        </div>
        <div className="partners-logos">
          <a
            href="https://www.teenchallengeqld.org.au/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Teen Challenge Queensland (opens in a new tab)"
            className="partners-link"
          >
            <Image
              src="/images/partners/teen-challenge-queensland.png"
              alt="Teen Challenge Queensland — restoring hope, rebuilding lives"
              width={754}
              height={268}
              className="partners-logo"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    title: "PoA Voting Blockchain",
    description: "Assisted in end-to-end architecture and delivery of a proprietary PoA blockchain designed for secure enterprise token settlement.",
    stack: ["Consensus", "Node Infrastructure", "Security"]
  },
  {
    title: "Custom Wallet Platform",
    description: "Extended MetaMask into a tailored wallet environment for managed network support, transaction workflows, and safer user operations.",
    stack: ["MetaMask Fork", "Web3", "Wallet UX"]
  },
  {
    title: "3D NFT Marketplace",
    description: "Built an immersive marketplace with bidding, buying, and selling flows across ERC-20, ERC-721, and ERC-1155 standards.",
    stack: ["Solidity", "NFT", "Marketplace"]
  },
  {
    title: "Blockchain Explorer Suite",
    description: "Customized Blockscout to deliver real-time transaction analytics, traceability, and operational transparency.",
    stack: ["Blockscout", "Indexing", "Monitoring"]
  }
];

export default function Projects() {
  return (
    <section id="work" className="relative z-20 border-t border-white/10 bg-[#121212] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/90">Selected Work</p>
            <h3 className="mt-3 text-3xl font-semibold text-white md:text-5xl">Blockchain case studies built for scale.</h3>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-base">
            Focused on decentralized architecture, smart contract reliability, and production delivery across wallet, explorer, and marketplace systems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-glow md:p-8"
            >
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-400/0 via-cyan-300/0 to-violet-400/0 opacity-0 transition group-hover:opacity-100" />
              <h4 className="relative text-2xl font-medium text-white">{project.title}</h4>
              <p className="relative mt-3 text-sm leading-relaxed text-white/70 md:text-base">{project.description}</p>

              <div className="relative mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.16em] text-white/75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
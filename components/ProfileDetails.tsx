const experiences = [
  {
    role: "Sub-Lead & Software Engineer (Blockchain Developer)",
    company: "DTS INC., Pakistan",
    period: "May 2021 – Present",
    highlights: [
      "Co-led development of a proprietary blockchain using a Proof-of-Authority (PoA) consensus model from architecture to deployment.",
      "Built a custom wallet by extending the MetaMask codebase for a private ecosystem.",
      "Forked and customized Blockscout to deliver a proprietary explorer with real-time visibility.",
      "Delivered a 3D NFT marketplace with ERC-20, ERC-721, and ERC-1155 support including bidding, buying, and selling.",
      "Developed and audited smart contracts for multiple token utilities and secure transfer flows.",
      "Contributed to Ethereum mining desktop app and pool optimization for better operational efficiency."
    ]
  },
  {
    role: "Lab Instructor (Part-Time)",
    company: "Iqra University",
    period: "June 2024 – Present",
    highlights: [
      "Led practical labs on Database Management Systems with SQL, ER modeling, and normalization.",
      "Delivered hands-on Object-Oriented Programming sessions in Java.",
      "Conducted Data Structures labs covering arrays, linked lists, stacks, queues, and trees in Java."
    ]
  },
  {
    role: "Web Developer",
    company: "Brainzix Technology",
    period: "Dec 2020 – Apr 2021",
    highlights: [
      "Led full-stack client delivery across WordPress, PHP, and JavaScript projects.",
      "Improved website performance by approximately 40% across 15+ client engagements."
    ]
  }
];

const skillGroups = [
  {
    title: "Blockchain & Smart Contracts",
    items: ["Ethereum", "Solidity", "PoA", "PoW", "ERC-20", "ERC-721", "ERC-1155", "Mining Pools", "Crypto Bots"]
  },
  {
    title: "Web3 & Full-Stack",
    items: ["Web3.js", "React.js", "Node.js", "MongoDB", "DApp Development", "Marketplace Architecture"]
  },
  {
    title: "Programming",
    items: ["Solidity", "Python", "JavaScript", "C++", "C#", "PHP", "SQL"]
  },
  {
    title: "Research & Data",
    items: [
      "Blockchain Security",
      "Consensus Mechanisms",
      "Decentralization",
      "TensorFlow",
      "Keras",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Web3.py"
    ]
  }
];

const publications = [
  "IEEE GCCE 2025: Late Transaction Settlement on PoA Voting Blockchain for Higher Security Crypto Token Transfer",
  "IEEE GCCE 2024: Representative Node on Voting Blockchain for High Secure Mobile Wallet Users"
];

const certifications = [
  "Certified in Information Technology (2020–2021)",
  "Certified in WordPress Development",
  "AWS Solutions Architect – Certified",
  "Data Science Specialization (Ongoing)",
  "Blockchain Specialization"
];

export default function ProfileDetails() {
  return (
    <section id="about" className="relative z-20 border-t border-white/10 bg-[#121212] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl space-y-14 md:space-y-20">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300/90">About</p>
            <h3 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-5xl">
              Blockchain engineer focused on secure, scalable decentralized systems.
            </h3>
          </div>
          <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm leading-relaxed text-white/75 backdrop-blur md:text-base">
            Results-driven blockchain developer with 5+ years of experience building production-grade wallets,
            explorers, NFT marketplaces, and smart contract ecosystems. Combines research-backed thinking with
            practical engineering leadership to ship resilient Web3 products.
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/90">Experience</p>
          <div className="mt-6 grid gap-5">
            {experiences.map((experience) => (
              <article key={`${experience.company}-${experience.role}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur md:p-7">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <h4 className="text-xl font-medium text-white md:text-2xl">{experience.role}</h4>
                  <span className="text-xs uppercase tracking-[0.18em] text-white/55">{experience.period}</span>
                </div>
                <p className="mt-1 text-sm text-white/70 md:text-base">{experience.company}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/75 md:text-base">
                  {experience.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div id="skills">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/90">Technical Skills</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
                <h5 className="text-lg font-medium text-white">{group.title}</h5>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.14em] text-white/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div id="publications" className="grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur md:p-7">
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300/90">Publications</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/75 md:text-base">
              {publications.map((publication) => (
                <li key={publication} className="flex gap-3">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/80" />
                  <span>{publication}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur md:p-7">
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300/90">Certifications</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/75 md:text-base">
              {certifications.map((certification) => (
                <li key={certification} className="flex gap-3">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/80" />
                  <span>{certification}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
const clients = ['Parent Rated Provision', 'Growing Futures Cornwall', 'Sensory Cove', 'RugbyConnect', 'Serenity Hypnotherapy'];

export default function TrustBar() {
  return (
    <div className="border-y border-border bg-card/60" aria-label="Recent clients">
      <div className="container-site py-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground shrink-0">Recent projects</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 list-none">
          {clients.map((name) => (
            <li key={name} className="text-[15px] font-semibold tracking-[-0.02em] text-foreground/55">{name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

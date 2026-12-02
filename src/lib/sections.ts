export const sections: Record<string, { label: string; noun: string; blurb: string }> = {
  companies: { label: 'Companies', noun: 'Company', blurb: 'What each company does and where I stand on it.' },
  valuations: { label: 'Valuations', noun: 'Valuation', blurb: 'What a company is worth, dated, with the model to download.' },
  sectors: { label: 'Sectors', noun: 'Sector', blurb: 'How an industry makes money and who wins.' },
  cases: { label: 'Cases', noun: 'Case', blurb: 'Business problems worked from situation to recommendation.' },
  research: { label: 'Research', noun: 'Research', blurb: 'Memos, papers and private equity reports.' },
};
export const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const when = (d: any) => d.dateLabel ?? fmtDate(d.date);
export function meta(section: string, d: any): string[] {
  const m: Record<string, any[]> = {
    companies: [d.ticker, d.sector, d.geography],
    valuations: [d.method, `Version ${d.version}`, d.model ? 'Model attached' : null],
    cases: [d.kind === 'live' ? 'Live case' : 'Historical case', d.outcome],
    research: [d.kind],
  };
  return (m[section] ?? []).filter(Boolean);
}

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p: string) => base + p;

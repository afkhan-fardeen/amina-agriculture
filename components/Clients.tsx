import T from './T';
import type { Key } from '@/lib/i18n';

type Row = { client: Key; sites?: Key; since?: string };
type Group = { label: Key; rows: Row[] };

/** De-duplicated from the three overlapping project tables in the company profile. Private owners' names are intentionally omitted. */
const groups: Group[] = [
  { label: 'g1', rows: [
    { client: 'k1', sites: 's1', since: '2010' },
    { client: 'k2', sites: 's2' },
    { client: 'k3', sites: 's3' },
  ] },
  { label: 'g6', rows: [
    { client: 'k4', since: '2018' },
    { client: 'k6', since: '2018' },
    { client: 'k5', since: '2020' },
    { client: 'k11', sites: 's4', since: '2020' },
    { client: 'k8', sites: 's6' },
    { client: 'k7', sites: 's7' },
    { client: 'k9', sites: 's9' },
    { client: 'k12', sites: 's5' },
    { client: 'k13' },
    { client: 'k10', sites: 's8' },
  ] },
  { label: 'g8', rows: [
    { client: 'k14', sites: 's10', since: '2010' },
  ] },
];

export default function Clients() {
  return (
    <section className="s cl-s" id="clients">
      <div className="wrap">
        <div className="head rv">
          <div><T k="clEyebrow" as="div" className="eyebrow" /><T k="clTitle" as="h2" /></div>
          <T k="clSub" as="p" />
        </div>
        <table className="reg rv">
          <thead>
            <tr><T k="clCol1" as="th" scope="col" /><T k="clCol2" as="th" scope="col" /><T k="clCol3" as="th" scope="col" /></tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.label}>
              <tr className="grp"><T k={g.label} as="th" colSpan={3} scope="colgroup" /></tr>
              {g.rows.map((r) => (
                <tr key={r.client}>
                  <T k={r.client} as="th" scope="row" />
                  <td dir="ltr">{r.sites ? <T k={r.sites} /> : null}</td>
                  <td>{r.since ?? ''}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}

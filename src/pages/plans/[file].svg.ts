import { layouts } from '../../data/layouts';
import { has } from '../../config/pages';
import { drawPlan, planHeight, PLAN_W, type Plan } from '../../lib/plan';

// Real image files, so image search can show them. Google does not index drawings placed inside the page code.
// Built only when the design guide is, because these are design drawings.
export const getStaticPaths = () => (has('/factory-shed-design-guide/') ? layouts : []).map((l) => ({ params: { file: l.file }, props: { plan: l.plan, name: l.name } }));
export const GET = ({ props }: { props: { plan: Plan; name: string } }) => {
  const h = planHeight(props.plan);
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PLAN_W} ${h}" width="${PLAN_W * 3}" height="${h * 3}" font-family="Barlow, Arial, sans-serif" font-size="12.5" font-weight="600" fill="#16242F"><title>${props.name}</title><rect width="100%" height="100%" fill="#F4F7F9"/>${drawPlan(props.plan)}</svg>`,
    { headers: { 'content-type': 'image/svg+xml' } },
  );
};

import { handleLead, type Env } from '../../src/lib/lead';

export const onRequestPost = ({ request, env }: { request: Request; env: Env }) => handleLead(request, env);

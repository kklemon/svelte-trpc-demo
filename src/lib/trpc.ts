import { createTRPCClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from '$lib/server/trpc/routers';
import { browser } from '$app/environment';
import { page } from '$app/state';

export const createTRPC = () => {
	return createTRPCClient<AppRouter>({
		links: [
			httpBatchLink({
				url: browser ? `${page.url.origin}/api/trpc` : '/api/trpc'
			})
		]
	});
};

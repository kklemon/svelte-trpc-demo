import { router } from '../init';
import { greetings } from './greetings';

export const appRouter = router({
	greetings
});

export type AppRouter = typeof appRouter;

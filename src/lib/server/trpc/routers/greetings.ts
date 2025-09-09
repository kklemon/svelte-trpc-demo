import { z } from 'zod';
import { router, publicProcedure } from '../init';

export const greetings = router({
	greet: publicProcedure
		.input(
			z.object({
				name: z.string()
			})
		)
		.mutation(async ({ input }) => {
			return `Hello ${input.name}`;
		})
});

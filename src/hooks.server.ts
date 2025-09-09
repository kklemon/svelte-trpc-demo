export const handle = async ({ event, resolve }) => {
	event.locals.user = 'John Doe';

	return resolve(event);
};

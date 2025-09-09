<script lang="ts">
	import { createTRPC } from '$lib/trpc';

	const trpc = createTRPC();

	let name = $state<string>('');
	let greeting = $state<string | null>(null);

	const handleGreeting = async () => {
		greeting = await trpc.greetings.greet.mutate({ name });
	};
</script>

<div class="space-y-2 p-4">
	<h1>Welcome to Svelte tRPC Demo</h1>

	<div class="flex items-center gap-2">
		<label for="name">Name:</label>
		<input type="text" bind:value={name} class="rounded-md border border-gray-300 p-2" />
		<button onclick={handleGreeting} class="rounded-md bg-blue-500 p-2 text-white">Greet</button>
	</div>

	<p>{greeting}</p>
</div>

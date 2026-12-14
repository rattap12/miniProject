export function Homepage() {
    document.querySelector('#app').innerHTML = `
        <h1 class="text-3xl font-bold">Home</h1>
        <p class="mt-2 text-slate-600">Welcome</p>

        <a href="/profile"
        class="mt-6 inline-block rounded-lg
        bg-sky-700 px-6 py-3 text-white">
    Back
</a>
`
}
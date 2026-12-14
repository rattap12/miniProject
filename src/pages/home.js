export function Homepage() {
    document.querySelector('#app').innerHTML = `

        <!-- Hero Section -->
        <section class="bg-[#EDE5DB] px-6 py-24 md:px-16 md:py-36">

            <div class="mx-auto max-w-6xl">

                <p class="text-sm tracking-[0.3em] text-[#947B62]">
                    WELCOME TO COZY ROOM
                </p>

                <h1 class="mt-5 max-w-2xl text-4xl font-bold leading-tight text-[#6F5A46] md:text-6xl">
                    Make Your Bedroom Feel Like Home.
                </h1>

                <p class="mt-6 max-w-lg text-[#8B7967]">
                    เติมเต็มความอบอุ่นให้ห้องนอนของคุณ
                    ด้วยของตกแต่งที่เรียบง่ายและมีสไตล์
                </p>

                <a href="/shop"
                    class="mt-8 inline-block rounded-full bg-[#806B57] px-8 py-4 text-white hover:bg-[#65513F]">
                    EXPLORE PRODUCTS →
                </a>

            </div>
        </section>

        <!-- Categories -->
        <section class="mx-auto max-w-6xl px-6 py-16">

            <div class="mb-10 text-center">

                <p class="text-sm tracking-[0.3em] text-[#A48A70]">
                    OUR COLLECTION
                </p>

                <h2 class="mt-3 text-3xl font-bold text-[#705B47]">
                    Find Your Cozy Style
                </h2>

            </div>

            <div class="grid grid-cols-2 gap-4 md:grid-cols-4">

                <div class="rounded-2xl bg-[#EDE5DB] p-8 text-center">
                    <div class="text-4xl">💡</div>
                    <h3 class="mt-4 font-semibold text-[#705B47]">โคมไฟ</h3>
                </div>

                <div class="rounded-2xl bg-[#EDE5DB] p-8 text-center">
                    <div class="text-4xl">🛏️</div>
                    <h3 class="mt-4 font-semibold text-[#705B47]">หมอน</h3>
                </div>

                <div class="rounded-2xl bg-[#EDE5DB] p-8 text-center">
                    <div class="text-4xl">🖼️</div>
                    <h3 class="mt-4 font-semibold text-[#705B47]">รูปภาพติดผนัง</h3>
                </div>

                <div class="rounded-2xl bg-[#EDE5DB] p-8 text-center">
                    <div class="text-4xl">🧸</div>
                    <h3 class="mt-4 font-semibold text-[#705B47]">ตุ๊กตา</h3>
                </div>

            </div>

        </section>

        <!-- Promotion -->
        <section class="mx-6 mb-16 rounded-3xl bg-[#E8DED1] px-6 py-16 text-center">

            <h2 class="text-3xl font-bold text-[#705B47]">
                Your Dream Bedroom Starts Here
            </h2>

            <p class="mt-4 text-[#8B7967]">
                Discover beautiful things for your personal space.
            </p>

            <a href="/shop"
                class="mt-7 inline-block rounded-full bg-[#806B57] px-8 py-3 text-white">
                SHOP COLLECTION
            </a>

        </section>

    `
}

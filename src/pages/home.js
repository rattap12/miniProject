
export function Homepage() {
    document.querySelector('#app').innerHTML = `

        <!-- Hero Section -->
        <section class="bg-[#EDE5DB] px-6 py-12 md:px-16 md:py-20">

            <div class="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

                <!-- Text -->
                <div>
                    <p class="text-sm tracking-[0.3em] text-[#947B62]">
                        WELCOME TO COZY ROOM
                    </p>

                    <h1 class="mt-5 text-4xl font-bold leading-tight text-[#6F5A46] md:text-6xl">
                        Make Your Bedroom
                        Feel Like Home.
                    </h1>

                    <p class="mt-6 leading-7 text-[#8B7967]">
                        เติมเต็มความอบอุ่นให้ห้องนอนของคุณ
                        ด้วยของตกแต่งที่เรียบง่ายและมีสไตล์
                    </p>

                    <a href="/shop"
                        class="mt-8 inline-block rounded-full bg-[#806B57] px-8 py-4 text-white transition hover:bg-[#65513F]">
                        EXPLORE PRODUCTS →
                    </a>
                </div>

                <!-- Image -->
                <div class="overflow-hidden rounded-3xl shadow-xl">
                    <img
                        src="/images/house.webp.png"
                        alt="COZY ROOM inspiration"
                        class="h-[300px] w-full object-cover md:h-[450px]"
                    />
                </div>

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

                    <!-- Image -->
                <div class="overflow-hidden rounded-3xl shadow-xl">
                    <img
                        src="/images/2.jpg"
                        alt="COZY ROOM inspiration"
                        class="h-[300px] w-full object-cover md:h-[450px]"
                    />
                </div>

                    <h3 class="mt-4 font-semibold text-[#705B47]">โคมไฟ</h3>
                </div>

                <div class="rounded-2xl bg-[#EDE5DB] p-8 text-center">

                    <!-- Image -->
                <div class="overflow-hidden rounded-3xl shadow-xl">
                    <img
                        src="/images/6.jpg"
                        alt="COZY ROOM inspiration"
                        class="h-[300px] w-full object-cover md:h-[450px]"
                    />
                </div>

                    <h3 class="mt-4 font-semibold text-[#705B47]">หมอน</h3>
                </div>

                <div class="rounded-2xl bg-[#EDE5DB] p-8 text-center">

                    <!-- Image -->
                <div class="overflow-hidden rounded-3xl shadow-xl">
                    <img
                        src="/images/3.avif"
                        alt="COZY ROOM inspiration"
                        class="h-[300px] w-full object-cover md:h-[450px]"
                    />
                </div>

                    <h3 class="mt-4 font-semibold text-[#705B47]">รูปภาพติดผนัง</h3>
                </div>

                <div class="rounded-2xl bg-[#EDE5DB] p-8 text-center">

                    <!-- Image -->
                <div class="overflow-hidden rounded-3xl shadow-xl">
                    <img
                        src="/images/1.jpg"
                        alt="COZY ROOM inspiration"
                        class="h-[300px] w-full object-cover md:h-[450px]"
                    />
                </div>

                    <h3 class="mt-4 font-semibold text-[#705B47]">ตุ๊กตา</h3>
                </div>

            </div>

        </section>

    `

}

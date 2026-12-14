export function Aboutpage() {
    document.querySelector('#app').innerHTML = `

        <section class="bg-[#EDE5DB] px-6 py-20 text-center">

         <p class="text-sm tracking-[0.3em] text-[#947B62]">
             ABOUT US
         </p>

         <h1 class="mt-4 text-4xl font-bold text-[#705B47]">
        About COZY ROOM
         </h1>

            <p class="mt-5 text-[#8B7967]">
             A little comfort makes a big difference.
            </p>

         <!-- About Image -->
            <div class="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl shadow-lg">

                <img
                 src="/images/house.jpg"
                    alt="About COZY ROOM"
                    class="h-[300px] w-full object-cover md:h-[450px]"
                />

            </div>

        </section>

        <section class="mx-auto max-w-4xl px-6 py-16">

            <div class="rounded-3xl bg-[#EDE5DB] p-10 text-center">

                <div class="text-6xl">🏡</div>

                <h2 class="mt-6 text-2xl font-bold text-[#705B47]">
                    Our Story
                </h2>

                <p class="mt-5 leading-8 text-[#806B57]">
                    COZY ROOM คือร้านขายของตกแต่งห้องนอน
                    ที่ต้องการให้ทุกคนมีพื้นที่พักผ่อน
                    ที่อบอุ่น สวยงาม และเป็นตัวของตัวเอง
                </p>

            </div>

            <div class="mt-10 grid gap-6 md:grid-cols-2">

                <div class="rounded-2xl bg-[#F0E9E0] p-7">
                    <h3 class="text-xl font-bold text-[#705B47]">
                        Our Vision
                    </h3>

                    <p class="mt-3 leading-7 text-[#806B57]">
                        สร้างแรงบันดาลใจในการตกแต่งห้องนอน
                        ให้เป็นพื้นที่แห่งความสุข
                    </p>
                </div>

                <div class="rounded-2xl bg-[#F0E9E0] p-7">
                    <h3 class="text-xl font-bold text-[#705B47]">
                        Our Mission
                    </h3>

                    <p class="mt-3 leading-7 text-[#806B57]">
                        นำเสนอของตกแต่งที่สวยงาม
                        และเหมาะกับไลฟ์สไตล์ของทุกคน
                    </p>
                </div>

            </div>

        </section>

    `
}


export function Shoppage() {

    const products = [
        {
            name: 'โคมไฟตั้งโต๊ะ',
            category: 'Lamps',
            price: 390,
            image: '/images/2.jpg'
        },
        {
            name: 'หมอนตกแต่ง',
            category: 'Pillows',
            price: 250,
            image: '/images/6.jpg'
        },
        {
            name: 'รูปภาพติดผนัง',
            category: 'Wall Art',
            price: 320,
            image: '/images/3.avif'
        },
        {
            name: 'ตุ๊กตาหมี',
            category: 'Plush Toys',
            price: 290,
            image: '/images/1.jpg'
        },
        {
            name: 'แจกันตกแต่ง',
            category: 'Decorations',
            price: 180,
            image: '/images/5.jpg'
        },
        {
            name: 'พรมขนนุ่ม',
            category: 'Rugs',
            price: 450,
            image: '/images/4.jpg'
        },
        {
            name: 'ผ้าปูที่นอน',
            category: 'Bedding',
            price: 690,
            image: '/images/7.jpg'
        }
    ]

    document.querySelector('#app').innerHTML = `

        <!-- Shop Header -->
        <section class="bg-[#EDE5DB] px-6 py-16 text-center">

            <p class="text-sm tracking-[0.3em] text-[#947B62]">
                COZY ROOM COLLECTION
            </p>

            <h1 class="mt-4 text-4xl font-bold text-[#705B47] md:text-5xl">
                Our Products
            </h1>

            <p class="mt-4 text-[#8B7967]">
                เติมเต็มความอบอุ่นให้ห้องนอนของคุณ
                ด้วยของตกแต่งที่คัดสรรมาอย่างดี
            </p>

        </section>

        <!-- Products -->
        <section class="mx-auto max-w-6xl px-6 py-16">

            <div class="mb-8 flex items-center justify-between">

                <h2 class="text-2xl font-bold text-[#705B47]">
                    All Products
                </h2>

                <p class="text-sm text-[#8B7967]">
                    ${products.length} Products
                </p>

            </div>

            <div class="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                ${products.map(product => `

                    <div class="group overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                        <!-- Product Image -->
                        <div class="h-64 overflow-hidden bg-[#EDE5DB]">

                            <img
                                src="${product.image}"
                                alt="${product.name}"
                                class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />

                        </div>

                        <!-- Product Details -->
                        <div class="p-5">

                            <p class="text-xs tracking-widest text-[#A48A70]">
                                ${product.category}
                            </p>

                            <h3 class="mt-2 text-lg font-semibold text-[#705B47]">
                                ${product.name}
                            </h3>

                            <div class="mt-5 flex items-center justify-between">

                                <p class="text-lg font-bold text-[#806B57]">
                                    ฿${product.price}
                                </p>

                                <button
                                    class="rounded-full bg-[#806B57] px-5 py-2 text-sm text-white transition hover:bg-[#65513F]">
                                    View Item
                                </button>

                            </div>

                        </div>

                    </div>

                `).join('')}

            </div>

        </section>

        <!-- Bottom Banner -->
        <section class="mx-6 mb-16 rounded-3xl bg-[#E8DED1] px-6 py-14 text-center">

            <h2 class="text-2xl font-bold text-[#705B47] md:text-3xl">
                Create Your Cozy Space
            </h2>

            <p class="mt-4 text-[#8B7967]">
                Make every corner of your bedroom special.
            </p>

            <a href="/"
                class="mt-7 inline-block rounded-full bg-[#806B57] px-8 py-3 text-white transition hover:bg-[#65513F]">
                BACK TO HOME
            </a>

        </section>

    `
}

export function Shoppage() {

    const products = [
        { name: 'โคมไฟตั้งโต๊ะ', price: 390, emoji: '💡' },
        { name: 'หมอนตกแต่ง', price: 250, emoji: '🛏️' },
        { name: 'รูปภาพติดผนัง', price: 320, emoji: '🖼️' },
        { name: 'ตุ๊กตาหมี', price: 290, emoji: '🧸' },
        { name: 'แจกันตกแต่ง', price: 180, emoji: '🏺' },
        { name: 'พรมขนนุ่ม', price: 450, emoji: '🧶' },
        { name: 'ผ้าปูที่นอน', price: 690, emoji: '🛏️' }
    ]

    document.querySelector('#app').innerHTML = `

        <section class="bg-[#EDE5DB] px-6 py-16 text-center">

            <p class="text-sm tracking-[0.3em] text-[#947B62]">
                COZY ROOM COLLECTION
            </p>

            <h1 class="mt-4 text-4xl font-bold text-[#705B47]">
                Our Products
            </h1>

            <p class="mt-4 text-[#8B7967]">
                ของตกแต่งห้องนอนที่คัดสรรมาเพื่อคุณ
            </p>

        </section>

        <section class="mx-auto max-w-6xl px-6 py-16">

            <h2 class="mb-8 text-2xl font-bold text-[#705B47]">
                All Products
            </h2>

            <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                ${products.map(product => `

                    <div class="overflow-hidden rounded-2xl border border-[#EAE2D8] bg-white transition hover:-translate-y-1 hover:shadow-lg">

                        <div class="flex h-48 items-center justify-center bg-[#EDE5DB] text-6xl">
                            ${product.emoji}
                        </div>

                        <div class="p-5">

                            <h3 class="font-semibold text-[#705B47]">
                                ${product.name}
                            </h3>

                            <div class="mt-4 flex items-center justify-between">

                                <p class="font-bold text-[#806B57]">
                                    ฿${product.price}
                                </p>

                                <button class="rounded-full bg-[#806B57] px-4 py-2 text-sm text-white">
                                    View Item
                                </button>

                            </div>

                        </div>

                    </div>

                `).join('')}

            </div>

        </section>

    `
}


export function Contactpage() {
    document.querySelector('#app').innerHTML = `

        <section class="bg-[#EDE5DB] px-6 py-16 text-center">

            <p class="text-sm tracking-[0.3em] text-[#947B62]">
                GET IN TOUCH
            </p>

            <h1 class="mt-4 text-4xl font-bold text-[#705B47]">
                Contact Us
            </h1>

            <p class="mt-4 text-[#8B7967]">
                ติดต่อสอบถามข้อมูลเพิ่มเติมได้ที่นี่
            </p>

        </section>

        <section class="mx-auto max-w-3xl px-6 py-16">

            <div class="rounded-3xl bg-white p-8 shadow-sm">

                <h2 class="text-2xl font-bold text-[#705B47]">
                    Send Us a Message
                </h2>

                <form id="contact-form" class="mt-6 space-y-5">

                    <div>
                        <label class="mb-2 block text-sm text-[#705B47]">
                            Your Name
                        </label>

                        <input type="text" required
                            placeholder="Enter your name"
                            class="w-full rounded-xl border border-[#EAE2D8] p-3 outline-none focus:border-[#A48A70]">
                    </div>

                    <div>
                        <label class="mb-2 block text-sm text-[#705B47]">
                            Email
                        </label>

                        <input type="email" required
                            placeholder="Enter your email"
                            class="w-full rounded-xl border border-[#EAE2D8] p-3 outline-none focus:border-[#A48A70]">
                    </div>

                    <div>
                        <label class="mb-2 block text-sm text-[#705B47]">
                            Message
                        </label>

                        <textarea rows="5" required
                            placeholder="Write your message..."
                            class="w-full rounded-xl border border-[#EAE2D8] p-3 outline-none focus:border-[#A48A70]"></textarea>
                    </div>

                    <button type="submit"
                        class="w-full rounded-full bg-[#806B57] py-3 text-white hover:bg-[#65513F]">
                        SEND MESSAGE
                    </button>

                    <p id="form-message" class="text-sm text-[#806B57]"></p>

                </form>

            </div>

        </section>

    `

    document.querySelector('#contact-form').addEventListener('submit', (event) => {
        event.preventDefault()

        document.querySelector('#form-message').textContent =
            'ขอบคุณสำหรับข้อความของคุณ!'
    })
}

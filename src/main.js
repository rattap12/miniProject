
import './style.css'

import { Homepage } from './pages/home'
import { Shoppage } from './pages/shop'
import { Aboutpage } from './pages/about'
import { Contactpage } from './pages/contact'

function render() {
    const path = window.location.pathname

    if (path === '/') {
        Homepage()
    }
    else if (path === '/shop') {
        Shoppage()
    }
    else if (path === '/about') {
        Aboutpage()
    }
    else if (path === '/contact') {
        Contactpage()
    }
    else {
        document.querySelector('#app').innerHTML = `
            <div class="py-24 text-center">
                <h1 class="text-5xl font-bold text-[#806B57]">
                    404
                </h1>

                <p class="mt-4 text-[#8B7967]">
                    Page Not Found
                </p>

                <a href="/" class="mt-6 inline-block underline text-[#806B57]">
                    Back to Home
                </a>
            </div>
        `
    }

    // Highlight Navbar
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === path) {
            link.classList.add('font-bold', 'text-[#A47C56]')
        }
    })
}

render()

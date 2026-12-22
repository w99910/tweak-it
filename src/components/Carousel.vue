<script setup lang="ts">
import { onMounted, ref } from "vue";
import page0 from '../assets/show-cases/show-case-0.webp?url';
import page1 from '../assets/show-cases/show-case-1.webp?url';
import page2 from '../assets/show-cases/show-case-2.webp?url';
import page3 from '../assets/show-cases/show-case-3.webp?url';
import page4 from '../assets/show-cases/show-case-4.webp?url';
import page5 from '../assets/show-cases/show-case-5.webp?url';
import page6 from '../assets/show-cases/show-case-6.webp?url';
import page7 from '../assets/show-cases/show-case-7.webp?url';
import page8 from '../assets/show-cases/show-case-8.webp?url';
import Splide from '@splidejs/splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';


const containerRef = ref(null)

const showCases = [
    { src: page0, alt: 'A TikTok profile with a light TweakIt theme' },
    { src: page1, alt: 'A YouTube channel with a blue and pink gradient behind it' },
    { src: page2, alt: 'Reddit with a blue grain theme' },
    { src: page3, alt: 'A Discord server with a deep blue theme' },
    { src: page4, alt: 'The X (Twitter) timeline with a warm light theme' },
    { src: page5, alt: 'A LinkedIn feed with a sepia theme' },
    { src: page6, alt: 'A Medium article with a dark reading theme' },
    { src: page7, alt: 'Twitch with a gradient showing through behind the streams' },
    { src: page8, alt: 'A GitHub dashboard with a dark blue theme' },
]

onMounted(() => {
    // init();
    const splide = new Splide('.splide', {
        type: 'loop',
        arrows: false,
        drag: false,
        perPage: 4,
        pagination: false,
        gap: '4rem',
        focus: 'center',
        perMove: 1,
        breakpoints: {
            520: {
                perPage: 1,
                gap: '2rem',
                autoScroll: {
                    speed: 0.35,
                    pauseOnHover: false,
                },
            },
            1024: {
                perPage: 3,
                gap: '3rem',
            }
        },
        autoScroll: {
            speed: 0.25,
            pauseOnHover: false,
        },
    });

    // splide.on('move', () => {
    //     const slides = document.querySelectorAll('.splide__slide');

    //     slides.forEach((slide, index) => {
    //         const slideRect = slide.getBoundingClientRect();
    //         const containerRect = splide.Components.Elements.track.getBoundingClientRect();

    //         // Calculate proximity to center
    //         const distanceFromCenter = Math.abs(slideRect.left + slideRect.width / 2 - containerRect.left - containerRect.width / 2);

    //         console.log(distanceFromCenter, slide)

    //         // Map the distance to a scale factor
    //         const scaleFactor = Math.max(1 - distanceFromCenter / containerRect.width, 0.8); // Scale between 0.8 and 1.0
    //         slide.style.transform = `scale(${scaleFactor})`;
    //     });
    // });

    splide.mount({ AutoScroll });

})
</script>
<template>
    <div ref="containerRef" class="w-screen z-10 py-12 mt-12">
        <section class="splide" aria-labelledby="carousel-heading">
            <div class="splide__track">
                <ul class="splide__list">
                    <li class="splide__slide" v-for="showCase in showCases" :key="showCase.src"><img class="rounded-lg" loading="lazy" decoding="async" width="960" height="539"
                            :alt="showCase.alt" :src="showCase.src" /></li>
                </ul>
            </div>
        </section>
    </div>
</template>


<style scoped></style>
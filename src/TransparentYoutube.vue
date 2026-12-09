<script setup lang="ts">
import { useHead } from '@unhead/vue';
import Layout from './layout/Layout.vue';
import { open } from './api';
import { arrowRight } from './icons';
import youtubeShowcase from './assets/show-cases/show-case-1.webp?url';

const title = 'Transparent YouTube Extension – Make YouTube See-Through | TweakIt';
const description =
    'Make YouTube transparent with a free browser extension. Swap the plain YouTube background for a transparent, gradient or custom image theme in two clicks.';

const faqs = [
    {
        q: 'How do I make YouTube transparent?',
        a: 'Install TweakIt, open YouTube, click the TweakIt icon in your toolbar, choose the Transparent preset and press Apply Style. YouTube’s solid background is removed so the theme behind it shows through.',
    },
    {
        q: 'Is the transparent YouTube theme free?',
        a: 'Yes. All preset styles, including Transparent and the gradient themes, are part of the free tier. Custom background images, per-site styles and sync are part of the paid plan.',
    },
    {
        q: 'Can I use my own picture behind YouTube?',
        a: 'Yes. Create a custom style and set Background Image to any image URL or CSS gradient. TweakIt places it behind the page and keeps text readable.',
    },
    {
        q: 'Which browsers does it work in?',
        a: 'Chrome, Firefox, Edge, Brave, Arc, Opera and other Chromium-based browsers.',
    },
    {
        q: 'Does it work on other sites too?',
        a: 'Yes. The same styles work on Reddit, X, GitHub, Gmail and almost any other website.',
    },
];

useHead({
    title,
    meta: [
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: 'https://tweakit.today/transparent-youtube' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
    ],
    link: [{ rel: 'canonical', href: 'https://tweakit.today/transparent-youtube' }],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            }),
        },
    ],
});
</script>

<template>
    <layout>
        <article class="flex z-10 flex-col w-full py-12 px-4 sm:px-8 text-slate-300 tracking-wide leading-relaxed gap-y-10">
            <header class="flex flex-col items-center text-center gap-y-5">
                <h1 class="font-bold text-4xl sm:text-5xl text-white">Make YouTube Transparent</h1>
                <p class="text-lg max-w-2xl">
                    TweakIt is a browser extension that replaces YouTube’s flat background with a transparent,
                    gradient or custom-image theme. Pick a preset, press apply, and YouTube looks the way you want.
                </p>
                <button @click="open"
                    class="flex items-center gap-x-2 px-6 py-3 rounded-lg bg-primary text-text-primary font-medium">
                    Add TweakIt for free
                    <span class="w-6 h-6 flex" v-html="arrowRight"></span>
                </button>
            </header>

            <figure class="flex flex-col items-center gap-y-3">
                <img :src="youtubeShowcase" width="960" height="539" decoding="async"
                    alt="YouTube home page with a transparent gradient background applied by TweakIt"
                    class="rounded-lg border border-gray-700 w-full max-w-4xl" />
                <figcaption class="text-sm text-slate-400">YouTube with a TweakIt gradient theme behind a transparent
                    page.</figcaption>
            </figure>

            <section class="flex flex-col gap-y-4">
                <h2 class="font-semibold text-2xl gradient-text">How to make YouTube transparent</h2>
                <ol class="list-decimal pl-6 flex flex-col gap-y-2">
                    <li>Install TweakIt from the Chrome Web Store or Firefox Add-ons.</li>
                    <li>Open <strong>youtube.com</strong> and click the TweakIt icon in your toolbar.</li>
                    <li>In <strong>Preset Styles</strong>, choose <strong>Transparent</strong> (or a gradient preset
                        such as Gradient or Grainy Blue).</li>
                    <li>Press <strong>Apply Style</strong>. On the paid plan you can tick “Apply this style only to
                        this website” to keep other sites unchanged.</li>
                </ol>
            </section>

            <section class="flex flex-col gap-y-4">
                <h2 class="font-semibold text-2xl gradient-text">Use your own background</h2>
                <p>
                    Want a photo or wallpaper behind YouTube? Create a custom style and set
                    <strong>Background Image</strong> to an image address or any CSS gradient. You can also change
                    font, text colour, width and spacing, and save the style to reuse on other sites. See the
                    <a class="underline text-primary" href="https://doc.tweakit.today/CustomStyle/Background_Image"
                        target="_blank">background image guide</a>.
                </p>
            </section>

            <section class="flex flex-col gap-y-4">
                <h2 class="font-semibold text-2xl gradient-text">Frequently asked questions</h2>
                <div v-for="faq in faqs" :key="faq.q" class="flex flex-col gap-y-1">
                    <h3 class="font-semibold text-white">{{ faq.q }}</h3>
                    <p>{{ faq.a }}</p>
                </div>
            </section>

            <footer class="flex flex-col items-center gap-y-4 pb-8">
                <p class="text-lg">Ready to restyle YouTube?</p>
                <button @click="open"
                    class="flex items-center gap-x-2 px-6 py-3 rounded-lg bg-primary text-text-primary font-medium">
                    Get TweakIt
                    <span class="w-6 h-6 flex" v-html="arrowRight"></span>
                </button>
                <router-link to="/" class="underline text-primary">See everything TweakIt can do</router-link>
                <router-link to="/blog/change-youtube-background" class="underline text-primary">More ways to change
                    the YouTube background</router-link>
                <router-link to="/blog/transparent-browser-glass-ui" class="underline text-primary">Make your whole
                    browser transparent</router-link>
            </footer>
        </article>
    </layout>
</template>

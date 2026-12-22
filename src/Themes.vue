<script setup lang="ts">
import { useHead } from '@unhead/vue';
import Layout from './layout/Layout.vue';
import InstallButton from './components/InstallButton.vue';
import { arrowRight } from './icons';

// Real screenshots of each free preset on the same article.
const images = import.meta.glob('./assets/themes/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const image = (name: string) => images[`./assets/themes/${name}.webp`];

const groups = [
    {
        id: 'backgrounds',
        heading: 'Gradient, picture and see-through themes',
        intro: 'These make the page see-through and put something behind it. Menus and popups get a frosted surface of their own, so they stay readable.',
        themes: [
            { slug: 'gradient', name: 'Gradient', text: 'Blue, purple and pink colour waves behind the page.' },
            { slug: 'dark-blue', name: 'Dark Blue', text: 'A deep navy glow.' },
            { slug: 'even-night', name: 'Even Night', text: 'A cool blue to teal gradient.' },
            { slug: 'soft-pink', name: 'Soft Pink', text: 'A pastel aqua to pink gradient.' },
            { slug: 'sky-background', name: 'Sky Background', text: 'A starry night sky photo.' },
            { slug: 'forest-background', name: 'Forest Background', text: 'A misty forest photo.' },
            { slug: 'grainy-blue', name: 'Grainy Blue', text: 'A bright blue with a soft film grain.' },
            { slug: 'grainy-white', name: 'Grainy White', text: 'A light grey paper grain.' },
            { slug: 'transparent', name: 'Transparent', text: 'Removes the page’s backgrounds, so a see-through browser such as Zen shows your wallpaper.' },
        ],
    },
    {
        id: 'dark-mode',
        heading: 'Dark mode themes',
        intro: 'Dark mode for websites that don’t have one, in four shades.',
        themes: [
            { slug: 'dark', name: 'Dark', text: 'Plain black with light text.' },
            { slug: 'night', name: 'Night', text: 'A blue-black that is gentle at night.' },
            { slug: 'dusk', name: 'Dusk', text: 'Soft charcoal grey with less contrast.' },
            { slug: 'grainy-dark', name: 'Grainy Dark', text: 'Near-black with film grain.' },
        ],
    },
    {
        id: 'reading',
        heading: 'Reading themes',
        intro: 'Calmer colours, other fonts and a narrower column for long articles.',
        themes: [
            { slug: 'tight-reader', name: 'Tight Reader', text: 'A narrow column of text in the Inter font on a near-black background.' },
            { slug: 'sepia', name: 'Sepia', text: 'Warm paper tones with brown text.' },
            { slug: 'minimalist', name: 'Minimalist', text: 'Off-white with a serif font.' },
            { slug: 'milky', name: 'Milky', text: 'A soft light grey for when white is too bright.' },
            { slug: 'hand-writing', name: 'Hand Writing', text: 'A handwriting font, for a notebook feel.' },
        ],
    },
];

const url = 'https://tweakit.today/themes';
const title = 'Free Website Themes: Dark, Gradient and Backgrounds | TweakIt';
const description = 'See all 18 free TweakIt themes on a real page: dark mode, gradients, background photos, see-through and reading themes for any website in Chrome or Firefox.';
const ogImage = new URL(image('gradient'), 'https://tweakit.today/').href;

useHead({
    title,
    meta: [
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { property: 'og:image', content: ogImage },
        { property: 'og:image:width', content: '960' },
        { property: 'og:image:height', content: '540' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: ogImage },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tweakit.today/' },
                    { '@type': 'ListItem', position: 2, name: 'Themes', item: url },
                ],
            }),
        },
    ],
});
</script>

<template>
    <layout>
        <article class="flex z-10 flex-col w-full py-12 px-4 sm:px-8 text-slate-300 leading-relaxed gap-y-12">
            <header class="flex flex-col items-center text-center gap-y-5">
                <h1 class="font-bold text-4xl sm:text-5xl text-white">18 free themes for any website</h1>
                <p class="text-lg max-w-2xl">
                    Every theme below is free in TweakIt. Open a website, click the TweakIt icon, pick one in
                    <strong>Preset Styles</strong> and press <strong>Apply Style</strong>.
                </p>
                <InstallButton class="px-6 py-3" v-slot="{ browser }">
                    Add to {{ browser }}, it's free
                    <span class="w-6 h-6 flex" v-html="arrowRight"></span>
                </InstallButton>
                <nav aria-label="Theme groups" class="flex flex-wrap justify-center gap-x-6 gap-y-2">
                    <a v-for="group in groups" :key="group.id" :href="`#${group.id}`">{{ group.heading }}</a>
                </nav>
            </header>

            <figure class="flex flex-col items-center gap-y-2">
                <img :src="image('none')" width="960" height="540" decoding="async"
                    alt="The Wikipedia article about auroras without any theme"
                    class="rounded-lg border border-gray-700 w-full max-w-2xl" />
                <figcaption class="text-sm text-slate-400">The page before a theme.</figcaption>
            </figure>

            <section v-for="group in groups" :key="group.id" :id="group.id" class="theme-group flex flex-col gap-y-4">
                <h2 class="font-semibold text-2xl gradient-text">{{ group.heading }}</h2>
                <p>{{ group.intro }}</p>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
                    <figure v-for="theme in group.themes" :key="theme.slug" class="flex flex-col gap-y-2">
                        <a :href="image(theme.slug)" target="_blank" rel="noopener">
                            <img :src="image(theme.slug)" width="960" height="540" loading="lazy" decoding="async"
                                :alt="`Wikipedia restyled with TweakIt's ${theme.name} theme`"
                                class="rounded-lg border border-gray-700 w-full" />
                        </a>
                        <figcaption>
                            <h3 class="font-semibold text-white">{{ theme.name }}</h3>
                            <p class="text-sm">{{ theme.text }}</p>
                        </figcaption>
                    </figure>
                </div>
            </section>

            <section class="flex flex-col gap-y-4">
                <h2 class="font-semibold text-2xl gradient-text">Make your own theme</h2>
                <p>
                    With the <a href="/#pricing">lifetime plan</a> you can build a custom style with your own
                    background image or gradient, colours, fonts, spacing and width, keep it on one site, and have it
                    re-applied every time the page loads. The
                    <a href="https://doc.tweakit.today" target="_blank">documentation</a> explains each setting.
                </p>
                <p>
                    Looking for one site in particular? See
                    <router-link to="/transparent-youtube">how to make YouTube transparent</router-link> or
                    <router-link to="/blog/custom-reddit-theme">how to theme Reddit</router-link>.
                </p>
            </section>

            <p class="text-xs text-slate-400">
                Screenshots show the Wikipedia article
                <a href="https://en.wikipedia.org/wiki/Aurora" target="_blank" rel="noopener">Aurora</a>, available under
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.
                Wikipedia is a trademark of the Wikimedia Foundation, which is not affiliated with TweakIt.
            </p>
        </article>
    </layout>
</template>

<style scoped>
.theme-group {
    scroll-margin-top: 5rem;
}
</style>

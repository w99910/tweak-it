<script setup lang="ts">
// Opened by the extension right after it is installed.
import { useHead } from '@unhead/vue';
import Layout from './layout/Layout.vue';
import panel from './assets/getting-started-panel.webp?url';
import { useStore } from './api';

const { browser } = useStore();

useHead({
    title: 'Getting started | TweakIt',
    meta: [
        { name: 'description', content: 'Apply your first TweakIt theme in three steps.' },
        { name: 'robots', content: 'noindex' },
    ],
    link: [{ rel: 'canonical', href: 'https://tweakit.today/getting-started' }],
});
</script>

<template>
    <layout>
        <article class="flex z-10 flex-col w-full max-w-3xl py-12 px-4 sm:px-8 text-slate-300 leading-relaxed gap-y-10">
            <header class="flex flex-col items-center text-center gap-y-3">
                <h1 class="font-bold text-4xl text-white">TweakIt is installed</h1>
                <p class="text-lg">Give a website its first theme in three steps.</p>
            </header>

            <ol class="flex flex-col gap-y-6">
                <li class="flex gap-x-4">
                    <span class="step">1</span>
                    <div>
                        <h2 class="font-semibold text-xl text-white">Keep TweakIt on your toolbar</h2>
                        <p v-if="browser === 'Firefox'">
                            The TweakIt icon should be next to the address bar. If it isn't, click the
                            <strong>Extensions</strong> button (the puzzle piece) and pin TweakIt to the toolbar.
                        </p>
                        <p v-else>
                            Click the <strong>Extensions</strong> button (the puzzle piece) next to the address bar, then
                            the pin beside TweakIt.
                        </p>
                    </div>
                </li>
                <li class="flex gap-x-4">
                    <span class="step">2</span>
                    <div>
                        <h2 class="font-semibold text-xl text-white">Open a website and click the icon</h2>
                        <p>
                            Try it on <a href="https://en.wikipedia.org/wiki/Aurora" target="_blank" rel="noopener">a
                                Wikipedia article</a> or your favourite site. Browser pages such as settings and the
                            extension stores can't be themed.
                        </p>
                    </div>
                </li>
                <li class="flex gap-x-4">
                    <span class="step">3</span>
                    <div>
                        <h2 class="font-semibold text-xl text-white">Pick a theme and press Apply Style</h2>
                        <p>
                            All themes under <strong>Preset Styles</strong> are free.
                            <router-link to="/themes">See what each one looks like</router-link>. Press
                            <strong>Reset</strong> to get the page back.
                        </p>
                    </div>
                </li>
            </ol>

            <img :src="panel" width="960" height="540" decoding="async"
                alt="The TweakIt panel open on a web page, with the Gradient theme selected"
                class="rounded-lg border border-gray-700 w-full" />

            <section class="flex flex-col gap-y-3">
                <h2 class="font-semibold text-xl text-white">Want it your way?</h2>
                <p>
                    Build your own style with a background image, colours and fonts, keep it on one site, and have it
                    re-applied whenever a page loads with the <a href="/#pricing">lifetime plan</a>. The
                    <a href="https://doc.tweakit.today" target="_blank">documentation</a> covers every setting, and
                    <a href="mailto:support@tweakit.today">support@tweakit.today</a> answers questions.
                </p>
            </section>
        </article>
    </layout>
</template>

<style scoped>
.step {
    flex: none;
    width: 2.25rem;
    height: 2.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    background: #3FE3C2;
    color: #0B0B0B;
    font-weight: 600;
}
</style>

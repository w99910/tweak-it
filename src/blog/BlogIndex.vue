<script setup lang="ts">
import { useHead } from '@unhead/vue';
import Layout from '../layout/Layout.vue';
import { posts } from './posts';
import { formatDate, imageUrl } from './format';

const url = 'https://tweakit.today/blog';
const title = 'Blog – Guides for Restyling Websites | TweakIt';
const description =
    'Guides to changing how websites look: backgrounds, transparent YouTube, dark mode on any site, custom Reddit themes, fonts and easier reading.';

const sorted = [...posts].sort((a, b) => b.published.localeCompare(a.published));

useHead({
    title,
    meta: [
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Blog',
                name: 'TweakIt Blog',
                url,
                blogPost: sorted.map((p) => ({
                    '@type': 'BlogPosting',
                    headline: p.title,
                    url: `${url}/${p.slug}`,
                    datePublished: p.published,
                })),
            }),
        },
    ],
});
</script>

<template>
    <layout>
        <div class="flex z-10 flex-col w-full py-12 px-4 sm:px-8 text-slate-300 tracking-wide leading-relaxed gap-y-10">
            <header class="flex flex-col items-center text-center gap-y-4">
                <h1 class="font-bold text-4xl sm:text-5xl text-white">TweakIt Blog</h1>
                <p class="text-lg max-w-2xl">Guides to making websites look the way you want, one site at a time.</p>
            </header>

            <ul class="grid gap-6 sm:grid-cols-2">
                <li v-for="post in sorted" :key="post.slug">
                    <router-link :to="`/blog/${post.slug}`"
                        class="no-underline text-slate-300 flex flex-col h-full rounded-lg border border-gray-700 bg-gray-gradient overflow-hidden hover:border-primary transition-colors">
                        <img v-if="post.image" :src="imageUrl(post.image)" :alt="post.imageAlt" width="960"
                            height="539" loading="lazy" decoding="async" class="w-full aspect-video object-cover" />
                        <div class="flex flex-col gap-y-2 p-5">
                            <time :datetime="post.published" class="text-sm text-slate-400">{{
                                formatDate(post.published) }}</time>
                            <h2 class="font-semibold text-xl text-white">{{ post.heading }}</h2>
                            <p class="text-slate-400">{{ post.description }}</p>
                            <span class="text-primary underline mt-auto pt-2">Read the guide</span>
                        </div>
                    </router-link>
                </li>
            </ul>
        </div>
    </layout>
</template>

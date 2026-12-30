<script setup lang="ts">
import { useHead } from '@unhead/vue';
import Layout from '../layout/Layout.vue';
import InstallButton from '../components/InstallButton.vue';
import { arrowRight } from '../icons';
import { posts, getPost } from './posts';
import { formatDate, imageUrl } from './format';

const props = defineProps<{ slug: string }>();

// Routes are generated from the posts list, so the post always exists.
const post = getPost(props.slug)!;
const url = `https://tweakit.today/blog/${post.slug}`;
const title = `${post.title} | TweakIt`;
const image = imageUrl(post.image);
const absoluteImage = image ? new URL(image, 'https://tweakit.today/').href : 'https://tweakit.today/og-image.png';
const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

useHead({
    title,
    meta: [
        { name: 'description', content: post.description },
        { property: 'og:type', content: 'article' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: post.description },
        { property: 'og:url', content: url },
        { property: 'og:image', content: absoluteImage },
        // Show-case screenshots are 960x539; the site default image is 1200x630.
        { property: 'og:image:width', content: image ? '960' : '1200' },
        { property: 'og:image:height', content: image ? '539' : '630' },
        { property: 'article:published_time', content: post.published },
        ...(post.updated ? [{ property: 'article:modified_time', content: post.updated }] : []),
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: post.description },
        { name: 'twitter:image', content: absoluteImage },
    ],
    link: [{ rel: 'canonical', href: url }],
    script: [
        {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'BlogPosting',
                        headline: post.title,
                        description: post.description,
                        image: absoluteImage,
                        datePublished: post.published,
                        dateModified: post.updated ?? post.published,
                        mainEntityOfPage: url,
                        author: { '@type': 'Organization', name: 'TweakIt', url: 'https://tweakit.today/' },
                        publisher: { '@type': 'Organization', name: 'TweakIt', url: 'https://tweakit.today/' },
                    },
                    {
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://tweakit.today/' },
                            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://tweakit.today/blog' },
                            { '@type': 'ListItem', position: 3, name: post.heading, item: url },
                        ],
                    },
                ],
            }),
        },
    ],
});
</script>

<template>
    <layout>
        <article class="flex z-10 flex-col w-full max-w-3xl py-12 px-4 sm:px-8 text-slate-300 tracking-wide leading-relaxed gap-y-8">
            <nav class="text-sm text-slate-400" aria-label="Breadcrumb">
                <router-link to="/blog" class="text-primary underline">Blog</router-link>
            </nav>
            <header class="flex flex-col gap-y-4">
                <h1 class="font-bold text-3xl sm:text-4xl text-white">{{ post.title }}</h1>
                <p class="text-sm text-slate-400">
                    <time :datetime="post.published">{{ formatDate(post.published) }}</time>
                    <template v-if="post.updated"> · Updated <time :datetime="post.updated">{{
                        formatDate(post.updated) }}</time></template>
                </p>
            </header>

            <figure v-if="image">
                <img :src="image" :alt="post.imageAlt" width="960" height="539" decoding="async"
                    class="rounded-lg border border-gray-700 w-full" />
            </figure>

            <div class="post-body" v-html="post.body"></div>

            <div class="flex flex-col items-center gap-y-4 py-4">
                <InstallButton class="px-6 py-3" v-slot="{ browser }">
                    Add TweakIt to {{ browser }}, free
                    <span class="w-6 h-6 flex" v-html="arrowRight"></span>
                </InstallButton>
            </div>

            <aside class="flex flex-col gap-y-4 border-t border-gray-700 pt-8">
                <h2 class="font-semibold text-xl text-white">More guides</h2>
                <ul class="flex flex-col gap-y-2">
                    <li v-for="other in others" :key="other.slug">
                        <router-link :to="`/blog/${other.slug}`">{{ other.heading }}</router-link>
                    </li>
                    <li><router-link to="/themes">All 18 free website themes</router-link></li>
                    <li><router-link to="/transparent-youtube">Make YouTube transparent</router-link></li>
                </ul>
            </aside>
        </article>
    </layout>
</template>

<style scoped>
.post-body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.post-body :deep(h2) {
    /* Keep in-page links clear of the fixed site header. */
    scroll-margin-top: 6rem;
    margin-top: 1.5rem;
    font-size: 1.5rem;
    line-height: 2rem;
    font-weight: 600;
    color: #fff;
}

.post-body :deep(ul) {
    list-style: disc;
    padding-left: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.post-body :deep(ol) {
    list-style: decimal;
    padding-left: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.post-body :deep(strong) {
    color: #fff;
}

.post-body :deep(code) {
    font-size: 0.875em;
    padding: 0.1em 0.35em;
    border-radius: 0.25rem;
    background: rgba(255, 255, 255, 0.08);
    word-break: break-word;
}

.post-body :deep(pre) {
    padding: 1rem;
    border-radius: 0.5rem;
    background: rgba(0, 0, 0, 0.35);
    overflow-x: auto;
}

.post-body :deep(pre code) {
    padding: 0;
    background: none;
}
</style>

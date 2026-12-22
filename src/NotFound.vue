<script setup lang="ts">
// Pre-rendered to 404.html, which Cloudflare Pages serves, with status 404,
// for addresses that don't exist.
import { useHead } from '@unhead/vue';
import Layout from './layout/Layout.vue';

useHead({
    title: 'Page not found | TweakIt',
    meta: [{ name: 'robots', content: 'noindex' }],
});
</script>

<template>
    <layout>
        <div class="flex z-10 flex-col w-full items-center text-center py-[15vh] px-4 text-slate-300 gap-y-6">
            <h1 class="font-bold text-4xl text-white">Page not found</h1>
            <p>There's nothing at this address.</p>
            <nav class="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Where to go">
                <router-link to="/">Home</router-link>
                <router-link to="/themes">Themes</router-link>
                <router-link to="/blog">Blog</router-link>
                <a href="https://doc.tweakit.today">Documentation</a>
            </nav>
        </div>
    </layout>
</template>

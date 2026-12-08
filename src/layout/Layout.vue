<script setup lang="ts">
import { lightning } from '../icons';
import AppFooter from '../components/App-Footer.vue';
import { reactive } from 'vue';
import { onMounted } from 'vue';
import { open } from '../api';

const data = reactive({
    width: 0,
    height: 0,
    showNav: false,
})

// window is not available while pre-rendering, so measure after mount.
onMounted(() => {
    data.width = window.innerWidth;
    data.height = window.innerHeight;
    window.addEventListener('resize', () => {
        data.width = window.innerWidth;
        data.height = window.innerHeight;
    })
})

</script>

<template>
    <div id="container"
        class="bg-radial-green scroll-smooth font-inter text-slate-200 tracking-wider flex flex-col items-center overflow-y-auto overflow-x-hidden"
        :style="data.width ? { width: data.width + 'px', height: data.height + 'px' } : { width: '100vw', height: '100vh' }">
        <!-- <div class="w-full p-3 gap-x-2 bg-primary text-dark flex items-center justify-center"> <svg
                xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-circle-alert w-6 h-6 min-w-4 min-h-4">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" x2="12" y1="8" y2="12" />
                <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg> Currently, our chrome extension was unpublished by mistake and now undergoing a new process. Sorry
            for any incovenience.</div> -->
        <div class="w-full items-center sm:bg-inherit bg-dark  relative  flex flex-col">
            <div class="w-full sticky top-0 flex items-center justify-center z-20 bg-transparent backdrop-blur px-4">
                <header id="header"
                    class="w-full sm:w-10/12 md:w-9/12 lg:w-8/12 2xl:w-7/12   py-4 flex items-center justify-between">
                    <router-link to="/" class="shrink-0">
                        <div class="flex items-center gap-x-2 shrink-0">
                            <img src="../assets/logo.svg" class="shrink-0" />
                        </div>
                    </router-link>
                    <nav v-show="data.width === 0 || data.width > 640 || data.showNav"
                        :class="{ 'hidden sm:flex': data.width === 0 }"
                        :style="data.width === 0 || data.width > 640 ? {} : { width: data.width + 'px', height: data.height + 'px' }"
                        class="flex sm:flex-row flex-col z-10 justify-center sm:bg-none bg-nav-gradient sm:justify-start fixed  top-0 left-0 sm:relative gap-y-8 items-center sm:gap-x-4 xl:gap-x-8">
                        <svg @click="data.showNav = false" xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round"
                            class="lucide lucide-x sm:hidden cursor-pointer absolute top-10 right-4">
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                        </svg>
                        <a href="/#features" class="text-lg sm:text-base xl:text-lg no-underline whitespace-nowrap">Features</a>
                        <a href="https://doc.tweakit.today" target="_blank"
                            class="text-lg sm:text-base xl:text-lg no-underline whitespace-nowrap">Documentation</a>
                        <a href="/#pricing" class="text-lg sm:text-base xl:text-lg no-underline whitespace-nowrap">Pricing</a>
                        <a href="/#frequently-asked-questions" class="text-lg sm:text-base xl:text-lg no-underline whitespace-nowrap">FAQs</a>
                        <router-link to="/blog" class="text-lg sm:text-base xl:text-lg no-underline whitespace-nowrap">Blog</router-link>
                        <button @click="open"
                            class="flex focus:outline-none sm:hidden items-center px-4 py-2 rounded-md gap-x-2 bg-primary text-text-primary">
                            Get Started
                            <span class="w-6 h-6 flex" v-html="lightning"></span>
                        </button>
                    </nav>
                    <button @click="open"
                        class="items-center hidden xl:flex shrink-0 whitespace-nowrap px-4 py-2 rounded-md gap-x-2 bg-primary text-text-primary">
                        Get Started
                        <span class="w-6 h-6 flex" v-html="lightning"></span>
                    </button>
                    <svg v-show="!data.showNav" @click="data.showNav = true" xmlns="http://www.w3.org/2000/svg"
                        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round"
                        class="lucide sm:hidden lucide-menu cursor-pointer">
                        <line x1="4" x2="20" y1="12" y2="12" />
                        <line x1="4" x2="20" y1="6" y2="6" />
                        <line x1="4" x2="20" y1="18" y2="18" />
                    </svg>
                </header>
            </div>
            <main class="relative flex w-full sm:w-10/12 md:w-9/12 lg:w-8/12 2xl:w-7/12 flex-col items-center">
                <div class="h-full left-0 absolute w-1/2 border-l border-[dashed] border-dashed">
                </div>
                <div class="h-full right-0 absolute w-1/2 border-r border-[dashed] border-dashed">
                </div>
                <slot></slot>
            </main>
        </div>
        <app-footer />
    </div>
</template>

<style scoped></style>

<script setup lang="ts">
import { useStore } from '../api';

const { browser, url } = useStore();
</script>

<template>
    <!-- A real link, so search engines and "open in new tab" can follow it. -->
    <a :href="url" target="_blank" rel="noopener" class="cta">
        <slot :browser="browser">Add to {{ browser }}</slot>
    </a>
</template>

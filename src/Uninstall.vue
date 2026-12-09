<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { onMounted, reactive } from 'vue';
import Layout from './layout/Layout.vue';

useHead({
    title: 'Sorry to see you go | TweakIt',
    meta: [
        { name: 'description', content: 'Tell us why you removed TweakIt.' },
        { name: 'robots', content: 'noindex' },
    ],
    link: [{ rel: 'canonical', href: 'https://tweakit.today/uninstall' }],
});

const ENDPOINT = 'https://app.tweakit.today/feedback/uninstall';

const reasons = [
    { value: 'broke_sites', label: 'It broke how some websites look or work' },
    { value: 'slow', label: 'It made pages slow' },
    { value: 'not_what_i_expected', label: "It wasn't what I expected" },
    { value: 'missing_feature', label: 'A feature I need is missing' },
    { value: 'too_expensive', label: 'The paid features cost too much' },
    { value: 'hard_to_use', label: 'It was hard to use' },
    { value: 'found_alternative', label: 'I found another extension' },
    { value: 'only_needed_once', label: 'I only needed it for a short time' },
    { value: 'other', label: 'Something else' },
];

const form = reactive({
    reasons: [] as string[],
    comment: '',
    // Added to the page address by the extension.
    context: {} as Record<string, string>,
    state: 'idle' as 'idle' | 'sending' | 'sent' | 'error',
});

onMounted(() => {
    const params = new URLSearchParams(window.location.search);
    for (const key of ['v', 'b', 'days', 'used']) {
        const value = params.get(key);
        if (value) form.context[key] = value;
    }
});

const submit = async () => {
    if (form.reasons.length === 0 && !form.comment.trim()) return;
    form.state = 'sending';
    try {
        const response = await fetch(ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                reasons: form.reasons,
                comment: form.comment,
                version: form.context.v,
                browser: form.context.b,
                days: form.context.days,
                used: form.context.used,
            }),
        });
        form.state = response.ok ? 'sent' : 'error';
    } catch (e) {
        form.state = 'error';
    }
};
</script>

<template>
    <layout>
        <div class="flex z-10 flex-col w-full max-w-2xl mx-auto py-[5vh] px-4 text-slate-300 tracking-wide leading-relaxed gap-y-6">
            <h1 class="text-primary text-3xl font-bold">Sorry to see you go</h1>

            <div v-if="form.state === 'sent'" class="flex flex-col gap-y-4">
                <p>Thank you. Every answer is read, and it shapes what gets fixed next.</p>
                <p>If you'd like a reply, write to <a href="mailto:support@tweakit.today">support@tweakit.today</a>.
                </p>
            </div>

            <form v-else @submit.prevent="submit" class="flex flex-col gap-y-5">
                <p>TweakIt has been removed. Could you tell us why? It takes ten seconds, and it's anonymous.</p>

                <fieldset class="flex flex-col gap-y-2">
                    <legend class="font-semibold text-white mb-2">Why did you remove it? Pick any that apply.</legend>
                    <label v-for="reason in reasons" :key="reason.value"
                        class="flex items-center gap-x-3 cursor-pointer">
                        <input type="checkbox" :value="reason.value" v-model="form.reasons"
                            class="w-4 h-4 accent-primary" />
                        <span>{{ reason.label }}</span>
                    </label>
                </fieldset>

                <label class="flex flex-col gap-y-2">
                    <span class="font-semibold text-white">Anything else? Which website or feature? (optional)</span>
                    <textarea v-model="form.comment" maxlength="1000" rows="4"
                        class="rounded bg-dark/60 border border-slate-600 p-3 text-slate-100 focus:outline-none focus:border-primary"></textarea>
                </label>

                <div class="flex items-center gap-x-4">
                    <button type="submit"
                        :disabled="form.state === 'sending' || (form.reasons.length === 0 && !form.comment.trim())"
                        class="bg-primary text-dark rounded px-5 py-2 font-semibold disabled:opacity-50">
                        {{ form.state === 'sending' ? 'Sending…' : 'Send' }}
                    </button>
                    <span v-if="form.state === 'error'" class="text-red-400 text-sm">
                        That didn't go through. Please try again, or email
                        <a href="mailto:support@tweakit.today">support@tweakit.today</a>.
                    </span>
                </div>

                <p class="text-sm text-slate-400">
                    Removed it by mistake?
                    <a href="https://chromewebstore.google.com/detail/tweakit-custom-themes-for/gkeoohnfijokalcjimhnodjlbdgfbibb"
                        target="_blank">Reinstall from the Chrome Web Store</a>
                    or <a href="https://addons.mozilla.org/firefox/addon/tweak-it/" target="_blank">Firefox Add-ons</a>.
                </p>
            </form>
        </div>
    </layout>
</template>

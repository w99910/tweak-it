import type { RouteRecordRaw } from 'vue-router'

import PrivacyPolicy from './PrivacyPolicy.vue'
import Home from './Home.vue'
import TermsConditions from './TermsConditions.vue'
import Welcome from './Welcome.vue'
import TransparentYoutube from './TransparentYoutube.vue'
import Uninstall from './Uninstall.vue'
import Themes from './Themes.vue'
import GettingStarted from './GettingStarted.vue'
import NotFound from './NotFound.vue'
import BlogIndex from './blog/BlogIndex.vue'
import BlogPost from './blog/BlogPost.vue'
import { posts } from './blog/posts'

export const routes: RouteRecordRaw[] = [
    { path: '/', component: Home },
    { path: '/privacy-policy', component: PrivacyPolicy },
    { path: '/terms-and-conditions', component: TermsConditions },
    { path: '/welcome', component: Welcome },
    { path: '/transparent-youtube', component: TransparentYoutube },
    { path: '/uninstall', component: Uninstall },
    { path: '/themes', component: Themes },
    { path: '/getting-started', component: GettingStarted },
    { path: '/blog', component: BlogIndex },
    // One static route per post so vite-ssg pre-renders each of them.
    ...posts.map((post) => ({
        path: `/blog/${post.slug}`,
        component: BlogPost,
        props: { slug: post.slug },
    })),
    // Built as 404.html; the catch-all covers links followed in the browser.
    { path: '/404', component: NotFound },
    { path: '/:pathMatch(.*)*', component: NotFound },
]

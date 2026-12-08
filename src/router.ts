import type { RouteRecordRaw } from 'vue-router'

import PrivacyPolicy from './PrivacyPolicy.vue'
import Home from './Home.vue'
import TermsConditions from './TermsConditions.vue'
import Welcome from './Welcome.vue'
import TransparentYoutube from './TransparentYoutube.vue'
import Uninstall from './Uninstall.vue'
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
    { path: '/blog', component: BlogIndex },
    // One static route per post so vite-ssg pre-renders each of them.
    ...posts.map((post) => ({
        path: `/blog/${post.slug}`,
        component: BlogPost,
        props: { slug: post.slug },
    })),
]

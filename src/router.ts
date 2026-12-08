import type { RouteRecordRaw } from 'vue-router'

import PrivacyPolicy from './PrivacyPolicy.vue'
import Home from './Home.vue'
import TermsConditions from './TermsConditions.vue'
import Welcome from './Welcome.vue'
import TransparentYoutube from './TransparentYoutube.vue'

export const routes: RouteRecordRaw[] = [
    { path: '/', component: Home },
    { path: '/privacy-policy', component: PrivacyPolicy },
    { path: '/terms-and-conditions', component: TermsConditions },
    { path: '/welcome', component: Welcome },
    { path: '/transparent-youtube', component: TransparentYoutube },
]

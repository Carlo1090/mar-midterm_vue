import { createRouter, createWebHistory } from 'vue-router';
import homePage from './pages/homePage.vue';
import aboutPage from './pages/aboutPage.vue';
import contactPage from './pages/contactPage.vue';

const routes = [
  { path: '/', component: homePage },
  { path: '/about', component: aboutPage },
  { path: '/contact', component: contactPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

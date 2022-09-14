import Vue from 'vue';
import Router from 'vue-router';
import Resume from '@/pages/resume';
import Home from '@/pages/home';
import MyResume from '@/pages/MyResume';

Vue.use(Router);

export default new Router({
  routes: [
    {
      path: '/',
      name: 'my-resume',
      component: MyResume,
    },
    {
      path: '/home',
      name: 'home',
      component: Home,
    },
    {
      path: '/resume/:resumeid',
      name: 'resume',
      component: Resume,
    },
  ],
});

import { AppRouteRecord } from '@/types/router'

export const mokuaiRoutes: AppRouteRecord = {
  path: '/mokuai',
  name: 'Mokuai',
  component: '/index/index',
  meta: {
    title: 'menus.mokuai.title',
    icon: 'ri:apps-2-line'
  },
  children: [
    {
      path: 'note',
      name: 'Note',
      component: '/mokuai/note',
      meta: {
        title: 'menus.mokuai.note',
        icon: 'ri:wallet-line',
        keepAlive: false
      }
    },
    {
      path: 'slider',
      name: 'Slider',
      component: '/mokuai/slider',
      meta: {
        title: 'menus.mokuai.slider',
        icon: 'ri:rectangle-line',
        keepAlive: false
      }
    }
  ]
}

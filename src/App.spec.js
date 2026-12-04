import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '@/App.vue'

const routes = [
  { path: '/', component: { template: '<div>home</div>' } },
  { path: '/about', component: { template: '<div>about</div>' } },
  { path: '/news', component: { template: '<div>news</div>' } }
]

async function mountApp() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push('/')
  await router.isReady()

  return mount(App, {
    global: {
      plugins: [router]
    }
  })
}

describe('App', () => {
  it('should render the navigation, main content and footer landmarks', async () => {
    const wrapper = await mountApp()

    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('main').exists()).toBe(true)
    expect(wrapper.find('footer').exists()).toBe(true)
  })
})

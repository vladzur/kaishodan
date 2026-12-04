import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import NavBarComponent from '@/components/NavBarComponent.vue'

const routes = [
  { path: '/', component: { template: '<div>home</div>' } },
  { path: '/about', component: { template: '<div>about</div>' } },
  { path: '/news', component: { template: '<div>news</div>' } }
]

async function mountNavBar() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  await router.push('/')
  await router.isReady()

  const wrapper = mount(NavBarComponent, {
    global: {
      plugins: [router]
    }
  })

  return { router, wrapper }
}

describe('NavBarComponent', () => {
  it('should render the three navigation links with their targets', async () => {
    const { wrapper } = await mountNavBar()
    const links = wrapper.findAll('nav a')

    expect(links).toHaveLength(3)
    expect(links.map((link) => link.text())).toEqual(['Inicio', 'Quienes somos', 'Noticias'])
    expect(links.map((link) => link.attributes('href'))).toEqual(['/', '/about', '/news'])
  })

  it('should mark the current route link as exact active', async () => {
    const { router, wrapper } = await mountNavBar()

    expect(wrapper.get('a[href="/"]').classes()).toContain('bg-brand-gold/15')
    expect(wrapper.get('a[href="/"]').classes()).toContain('router-link-active')

    await router.push('/about')
    await flushPromises()

    expect(wrapper.get('a[href="/about"]').classes()).toContain('bg-brand-gold/15')
    expect(wrapper.get('a[href="/"]').classes()).not.toContain('bg-brand-gold/15')
  })
})

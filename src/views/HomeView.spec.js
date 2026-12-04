import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import HomeView from '@/views/HomeView.vue'

describe('HomeView', () => {
  it('should render the welcome card content', () => {
    const wrapper = mount(HomeView)

    expect(wrapper.get('#welcome-title').text()).toContain(
      'Bienvenidos al club deportivo y academia Kai-Shodan'
    )
    expect(wrapper.text()).toContain('Jiyukan Villarrica, JKA Chile')
  })

  it('should render the banner above the welcome card', () => {
    const wrapper = mount(HomeView)

    expect(wrapper.get('h1').text()).toBe('Kai-Shodan')
    expect(wrapper.find('h2#welcome-title').exists()).toBe(true)
  })
})

import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import FooterComponent from '@/components/FooterComponent.vue'

describe('FooterComponent', () => {
  it('should render the current year and the club name', () => {
    const wrapper = mount(FooterComponent)
    const year = new Date().getFullYear()

    expect(wrapper.get('footer').text()).toContain(`© ${year} - Kai-Shodan`)
  })

  it('should render the JKA logo with a descriptive alternative text', () => {
    const wrapper = mount(FooterComponent)

    expect(wrapper.get('img').attributes('alt')).toBe('Japan Karate Association Chile')
  })
})

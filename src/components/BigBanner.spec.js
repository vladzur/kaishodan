import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BigBanner from '@/components/BigBanner.vue'

describe('BigBanner', () => {
  it('should render the club and dojo names', () => {
    const wrapper = mount(BigBanner)

    expect(wrapper.get('h1').text()).toBe('Kai-Shodan')
    expect(wrapper.get('h2').text()).toBe('Jiyukan Villarrica')
  })

  it('should render the logo and the background image layer', () => {
    const wrapper = mount(BigBanner)
    const background = wrapper.findAll('div[aria-hidden="true"]')[0]

    expect(wrapper.get('img').attributes('alt')).toBe('Logo de Kai-Shodan')
    expect(background.attributes('style')).toContain('/img/kai-shodan.jpg')
  })
})

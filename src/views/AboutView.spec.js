import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AboutView from '@/views/AboutView.vue'

describe('AboutView', () => {
  it('should render the history heading and its five paragraphs', () => {
    const wrapper = mount(AboutView)

    expect(wrapper.get('h1').text()).toBe('Historia de Kai-Shodan')
    expect(wrapper.findAll('p')).toHaveLength(5)
  })
})

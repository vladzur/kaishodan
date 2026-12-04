import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import NewsView from '@/views/NewsView.vue'

describe('NewsView', () => {
  it('should render the news article with its two paragraphs', () => {
    const wrapper = mount(NewsView)

    expect(wrapper.get('h1').text()).toBe('Noticia 1')
    expect(wrapper.findAll('p')).toHaveLength(2)
  })
})

import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Counter from './Counter.vue'

describe('Counter.vue', () => {
  it('should initialize counter to 0 and update on click', async () => {
    const wrapper = mount(Counter)
    const button = wrapper.find('button')

    expect(button.text()).toBe('Count is 0')

    await button.trigger('click')
    expect(button.text()).toBe('Count is 1')

    await button.trigger('click')
    expect(button.text()).toBe('Count is 2')
  })

  it('should initialize counter to a given initialCount', async () => {
    const wrapper = mount(Counter, {
      props: {
        initialCount: 5
      }
    })
    const button = wrapper.find('button')

    expect(button.text()).toBe('Count is 5')

    await button.trigger('click')
    expect(button.text()).toBe('Count is 6')
  })
})

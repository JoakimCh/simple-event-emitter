import assert from 'node:assert/strict'
import {test} from 'node:test'
import {EventEmitter} from './simple-event-emitter.js'

test('dispatches arguments, removes listeners and runs once listeners once', () => {
  const emitter = new EventEmitter()
  const received = []
  const listener = value => received.push(value)
  emitter.on('value', listener)
  emitter.once('value', value => received.push(value * 10))
  emitter.emit('value', 2)
  emitter.removeEventListener('value', listener)
  emitter.emit('value', 3)
  assert.deepEqual(received, [2, 20])
})

test('forwards rejected listener promises to the error listener', async () => {
  const emitter = new EventEmitter()
  const error = new Error('listener failed')
  const caught = new Promise(resolve => emitter.once('error', resolve))
  emitter.on('value', async () => { throw error })
  emitter.emit('value', 5)
  const failure = await caught
  assert.equal(failure.cause, error)
  assert.deepEqual(failure.args, [5])
})

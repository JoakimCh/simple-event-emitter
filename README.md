# Simple Event Emitter

A small, dependency-free JavaScript event emitter inspired by Node.js, using native ES modules.

## Quick start

```js
import {EventEmitter} from './simple-event-emitter.js'

const events = new EventEmitter()
events.on('message', text => console.log(text))
events.once('ready', () => console.log('Ready'))
events.emit('ready')
events.emit('message', 'Hello!')
```

Use the source directly in a modern browser or Node.js. See package.json for package metadata.

## API

- `on(event, listener, {first})` and `once(event, listener, {first})`: register a listener; first puts it at the beginning.
- `off(event, listener)`: remove a listener.
- `emit(event, ...args)`: synchronously dispatch an event.
- `eventNames()`, `listeners(event)`, `listenerCount(event)`: inspect registered listeners.
- `removeAllListeners(event)`: remove listeners for an event, or all events if omitted.

Exception and Promise rejection capture are configurable constructor options and default to enabled. Captured errors are routed to the error event (or the rejection hook where applicable). Register an error listener if using capture. This is not a drop-in implementation of every Node.js EventEmitter behavior; in particular emit does not return Node's boolean result.

## Status

Experimental 0.x implementation. Core source matches the archived implementation apart from trailing whitespace. Release preparation adds documentation and smoke tests; no claim of full Node compatibility.

Run the smoke tests with `node --test simple-event-emitter.test.js` on a modern Node.js version.

MIT license; see the repository license.

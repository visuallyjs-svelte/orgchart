---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Organisation chart in Svelte

Explore an interactive organisation chart with automatic hierarchical layout, employee cards that adapt their level of detail to the current zoom level, and a property inspector for viewing employee information and navigating between managers and direct reports.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

The reporting graph links employees by id. The person view and inspector both use `selectPerson` so navigation from an employee card and navigation through management relationships share the same selection and camera behaviour.

App binds the canvas instance to local state and derives `viewOptions` with `createViewOptions`. [The inspector](src/InspectorComponent.svelte) receives the same `selectPerson` callback used by the person view.

## Project structure

- [App](src/App.svelte) composes the views and binds their inputs.
- [PersonComponent.svelte](src/PersonComponent.svelte) — `PersonComponent` renders an employee record.
- [Global styles](src/index.css) provide the entry point for the layout and theme.

## Initialisation

[main.js](src/main.js) imports the stylesheet and mounts `App` on the `root` element in [index.html](index.html). [Vite](vite.config.js) compiles Svelte components with the Svelte plugin. App receives `/dataset.json` as its URL. Serve the [sample](public/dataset.json) at the site root.

## Data model

The [sample dataset](public/dataset.json) includes these fields on its first node.

```json
{
  "id": "1",
  "name": "Dave",
  "img": "tile-0.jpg",
  "title": "VP Marketing",
  "location": "Toronto"
}
```

The node holds a name, job title and image filename. The inspector uses incoming and outgoing edges for managers and direct reports. Changing a title leaves the reporting structure intact.

## Rendering

`InspectorComponent` exposes the selected object through `bind:current`.

The app passes `selectPerson` to `createViewOptions`. [The inspector](src/InspectorComponent.svelte) follows incoming and outgoing edges to show managers and reports.

## User interactions

Choose a related employee in the inspector. `selectPerson` obtains the diagram, calls `setSelection` on its model, then calls `centerOnAndZoom` on that same person. The inspector and camera should now refer to the same employee.

## Custom functionality

The zoom factor is set in the selection callback. Changing the staff data can preserve reporting lines by retaining ids.

## Extending the application

Change the zoom argument in `selectPerson` in [App](src/App.svelte) from 0.15 to 0.25. Navigate from a manager to a report and back. Check the framing in both directions and confirm the correct person remains selected.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=svelte) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=svelte) for event handling.

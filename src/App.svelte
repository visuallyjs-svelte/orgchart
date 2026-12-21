<script>
  import {
    SurfaceProvider,
    SurfaceComponent,
    MiniviewComponent,
    ControlsComponent,
  } from '@visuallyjs/browser-ui-svelte';
  import renderOptions from './render-options';
  import createViewOptions from './view-options.js';
  import OrgchartInspector from './InspectorComponent.svelte';
  let props = $props();
  let canvas = $state.raw(null);

  // set a person to be the current selection. We also zoom to focus on that individual.s
  function selectPerson(obj) {
    const diagram = canvas?.getSurface();
    if (!diagram) return;
    diagram.model.setSelection(obj);
    diagram.centerOnAndZoom(obj, 0.15);
  }
  let viewOptions = $derived(createViewOptions(selectPerson));
</script>

<div class="vjs-orgchart">
  <SurfaceProvider>
    <div class="vjs-orgchart-canvas">
      <SurfaceComponent
        bind:this={canvas}
        options={{
          ...renderOptions,
          vertices: {
            ...renderOptions.vertices,
            ...viewOptions,
          },
        }}
        url={props.url}
      >
        <MiniviewComponent></MiniviewComponent><ControlsComponent clear={false} undoRedo={false}
        ></ControlsComponent>
      </SurfaceComponent>
    </div>
    <div class="vjs-orgchart-rhs"><OrgchartInspector onSelect={selectPerson}></OrgchartInspector></div>
  </SurfaceProvider>
</div>

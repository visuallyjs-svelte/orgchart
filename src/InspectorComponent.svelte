<script>
  import officeLocations from './office-locations';
  import { InspectorComponent } from '@visuallyjs/browser-ui-svelte';
  let props = $props();
  function getImage(person) {
    return `/avatars/${person.data.img}`;
  }
  let selection = $state.raw(null);
</script>

{#snippet renderPersonLink(person)}
  <a
    class="vjs-orgchart-inspector-person"
    href="#"
    data-id={person.data.id}
    onclick={() => props.onSelect(person)}
  >
    <img src={getImage(person)} alt={person.data.name} />
    <div>
      {person.data.name}
      <span>{person.data.title}</span>
    </div>
  </a>
{/snippet}
<InspectorComponent bind:current={selection}>
  {@const current = selection}{#if current}{@const manager =
      current.getTargetEdges()[0]?.source}{@const reports = current
      .getSourceEdges()
      .map((edge) => edge.target)}
    <div class="vjs-orgchart-inspector">
      <h1>{current.data.name}</h1>
      <h2>{current.data.title}</h2>
      <div class="vjs-orgchart-inspector-details">
        <div class="vjs-node-status-container">
          <span
            class={`vjs-node-status ${current.data.online ? 'vjs-node-status-online' : 'vjs-node-status-offline'}`}
          ></span>
          <span class="vjs-node-status-text">
            {#if current.data.online}{'Online'}{:else}{'Offline'}{/if}
          </span>
        </div>
        <a href={`mailto:${current.data.email}`} class="vjs-node-email">{current.data.email}</a>
        <span class="vjs-node-location">
          {current.data.location}{#if true}{@const locationData = officeLocations.find(
              (loc) => loc.name === current.data.location,
            )}{@const timezone = locationData ? locationData.timezone : ''}{#if timezone}<span
                class="vjs-node-timezone"
              >
                ({timezone.match(/\((UTC[+-]\d+)\)/)?.[1] || timezone})
              </span>{/if}{/if}
        </span>
      </div>
      {#if manager != null}<h5>Reports to:</h5>
        {@render renderPersonLink(manager)}{/if}{#if reports.length > 0}<br />
        <h5>Reports:</h5>
        {#each reports as r}{@render renderPersonLink(r)}{/each}{/if}
    </div>{/if}
</InspectorComponent>

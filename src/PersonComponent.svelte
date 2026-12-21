<script>
  import { useZoom } from '@visuallyjs/browser-ui-svelte';
  import officeLocations from './office-locations';
  let props = $props();
  const { vertex: obj, ui, model } = props;
  const zoom = useZoom();
  function getImage() {
    return `/avatars/${props.data.img}`;
  }
  let locationData = $derived(officeLocations.find((loc) => loc.name === props.data.location));
  let timezone = $derived(locationData ? locationData.timezone : '');
  let isOnline = $derived(props.data.online);
</script>

<img src={getImage()} alt={props.data.name} />
<div>
  <strong>{props.data.name}</strong>
  <span class="vjs-node-title">{props.data.title}</span>
  {#if zoom.current > 1}<div class="vjs-node-status-container">
      <span
        class={`vjs-node-status ${isOnline ? 'vjs-node-status-online' : 'vjs-node-status-offline'}`}
      ></span>
      <span class="vjs-node-status-text">
        {#if isOnline}{'Online'}{:else}{'Offline'}{/if}
      </span>
    </div>
    <a href={`mailto:${props.data.email}`} class="vjs-node-email">{props.data.email}</a>
    <span class="vjs-node-location">
      {props.data.location}
      {#if timezone}<span class="vjs-node-timezone">
          ({timezone.match(/\((UTC[+-]\d+)\)/)?.[1] || timezone})
        </span>{/if}
    </span>{/if}
</div>

import { DEFAULT, EVENT_TAP } from "@visuallyjs/browser-ui";
import PersonComponent from "./PersonComponent.svelte";
function createViewOptions(selectPerson) {
  /**
   * View options map node/group types to the Svelte component used to render them and optionally to various aspects of the given vertex type's
   * behaviour.
   */
  return {
    // For all nodes, use this Svelte component to render. It uses a `PersonComponent` to render the person's
    // card, and attaches a tap handler which invokes the selectPerson method passed in to this module.
    nodeTypes: {
      [DEFAULT]: {
        events: {
          [EVENT_TAP]: p => {
            selectPerson(p.obj);
          }
        },
        component: PersonComponent
      }
    }
  };
}
export default createViewOptions;

<script setup lang="ts">
// The Lebenskreis of the flowering plant: seven stations on a circle. Stations reached so far are filled and ticked,
// the new one is ringed, the rest are open. A state is never shown by colour alone: the list below names it in words
// and the figure marks it with a symbol. The names and words come as props; the figure holds only the numbers.
// Its logic is in Lebenskreis.ts. It is a display, not an exercise.
import { computed } from "vue";
import { MITTE, RADIUS, stationen } from "./Lebenskreis.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The stage: which station is new (1 to the number of stations); the ones before are reached. */
  stufe: number;
  /** The names of the stations, in the order of the circle. */
  namen: string[];
  /** A short title above the figure. */
  titel: string;
  /** The words for a reached station. */
  erreicht: string;
  /** The words for the new station. */
  neu: string;
  /** The words for a station not reached yet. */
  offen: string;
  /** Whether a shortcut arrow from the first station to the last one shows (reproduction without seeds). */
  abkuerzung?: boolean;
  /** The sentence that says what the shortcut is, shown only with the shortcut. */
  abkuerzungText?: string;
}>();

const liste = computed(() => stationen(props.stufe, props.namen));
// the shortcut: a curve from the first to the last station, bent through the middle
const sehne = computed(() => {
  const erste = liste.value[0];
  const letzte = liste.value[liste.value.length - 1];
  if (!erste || !letzte) return "";
  return `M ${erste.x} ${erste.y} Q ${MITTE} ${MITTE} ${letzte.x} ${letzte.y}`;
});
</script>

<template>
  <figure class="lebenskreis">
    <figcaption class="lebenskreis-titel">{{ titel }}</figcaption>
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" class="lebenskreis-bild">
      <circle :cx="MITTE" :cy="MITTE" :r="RADIUS" class="lebenskreis-ring" />
      <path v-if="abkuerzung" :d="sehne" class="lebenskreis-abkuerzung" />
      <g v-for="s in liste" :key="s.nummer" :class="`lebenskreis-station lebenskreis-${s.zustand}`">
        <circle :cx="s.x" :cy="s.y" :r="s.zustand === 'neu' ? 14 : 11" />
        <path v-if="s.zustand === 'erreicht'" :d="`M ${s.x - 5} ${s.y} l 3.5 4 l 7 -8`" class="lebenskreis-haken" />
        <circle v-if="s.zustand === 'neu'" :cx="s.x" :cy="s.y" r="5" class="lebenskreis-punkt" />
      </g>
    </svg>
    <ol class="lebenskreis-liste">
      <li v-for="s in liste" :key="s.nummer" :class="`lebenskreis-${s.zustand}`">
        <span class="lebenskreis-name">{{ s.name }}</span>
        <span class="lebenskreis-zustand">{{
          s.zustand === "erreicht" ? erreicht : s.zustand === "neu" ? neu : offen
        }}</span>
      </li>
    </ol>
    <p v-if="abkuerzung && abkuerzungText" class="lebenskreis-hinweis">{{ abkuerzungText }}</p>
  </figure>
</template>

<style scoped>
.lebenskreis {
  margin: 1rem 0;
  padding: 0;
  max-width: 28rem;
}

.lebenskreis-titel {
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.lebenskreis-bild {
  display: block;
  width: 100%;
  max-width: 16rem;
  margin: 0 auto 0.75rem;
}

.lebenskreis-ring {
  fill: none;
  stroke: var(--page-border);
  stroke-width: 3;
  stroke-dasharray: 3 4;
}

.lebenskreis-abkuerzung {
  fill: none;
  stroke: var(--page-accent);
  stroke-width: 2.5;
  stroke-dasharray: 6 4;
}

.lebenskreis-station circle {
  stroke: var(--page-text);
  stroke-width: 2;
}

.lebenskreis-erreicht circle {
  fill: var(--page-accent);
}

.lebenskreis-neu circle {
  fill: var(--page-surface);
  stroke-width: 3.5;
}

.lebenskreis-neu .lebenskreis-punkt {
  fill: var(--page-text);
  stroke: none;
}

.lebenskreis-offen circle {
  fill: var(--page-surface);
  stroke: var(--page-muted);
  stroke-dasharray: 2 2;
}

.lebenskreis-haken {
  fill: none;
  stroke: var(--page-on-accent);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lebenskreis-liste {
  margin: 0;
  padding-left: 1.5rem;
}

.lebenskreis-liste li {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.15rem 0;
}

.lebenskreis-zustand {
  color: var(--page-muted);
}

li.lebenskreis-neu .lebenskreis-name {
  font-weight: 700;
}

li.lebenskreis-offen .lebenskreis-name {
  color: var(--page-muted);
}

.lebenskreis-hinweis {
  margin: 0.5rem 0 0;
}
</style>

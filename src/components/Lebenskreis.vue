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
  /** Whether no station is new: the stations up to the stage are all reached (a page that adds no station). */
  ohneNeu?: boolean;
  /** Whether a shortcut arrow from the first station to the last one shows (reproduction without seeds). */
  abkuerzung?: boolean;
  /** The sentence that says what the shortcut is, shown only with the shortcut. */
  abkuerzungText?: string;
}>();

const liste = computed(() => stationen(props.stufe, props.namen, props.ohneNeu));
// an arrowhead on the circle halfway between station 1 and 2, pointing clockwise
const pfeil = computed(() => {
  const winkel = Math.PI / liste.value.length - Math.PI / 2;
  const x = MITTE + RADIUS * Math.cos(winkel);
  const y = MITTE + RADIUS * Math.sin(winkel);
  const tx = -Math.sin(winkel);
  const ty = Math.cos(winkel);
  const nx = Math.cos(winkel);
  const ny = Math.sin(winkel);
  const punkt = (a: number, b: number) => `${(x + a * tx + b * nx).toFixed(2)} ${(y + a * ty + b * ny).toFixed(2)}`;
  return `M ${punkt(-6, 5)} L ${punkt(4, 0)} L ${punkt(-6, -5)} Z`;
});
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
        <text :x="s.x" :y="s.y - 17" class="lebenskreis-nummer" text-anchor="middle">{{ s.nummer }}</text>
      </g>
      <!-- the direction: an arrowhead on the ring, clockwise, between the first and the second station -->
      <path :d="pfeil" class="lebenskreis-pfeil" />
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

.lebenskreis-pfeil {
  fill: var(--page-text);
}

.lebenskreis-nummer {
  fill: var(--page-text);
  font-size: 10px;
  font-weight: 700;
  stroke: none;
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

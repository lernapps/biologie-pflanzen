<script setup lang="ts">
// A wind tunnel for fruits: the learner chooses a fruit, switches the wind on and reads how far it flies as a bar.
// The distances are rough model values, not measurements; the page says so. The fruits tested stay in a list so that
// the learner can compare them. Before the first test it shows nothing, so that the page does not give an answer.
// Its logic is in Windkanal.ts. It is a display, not an exercise.
import { computed, ref } from "vue";
import { balken, groessteWeite, weiteText, type Frucht } from "./Windkanal.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The fruits to choose from. */
  fruechte: { name: string; weite: number; bau: string }[];
  /** A title above the tunnel. */
  titel: string;
  /** What to do, one sentence. */
  anleitung: string;
  /** The label of the button that switches the wind on. */
  windAn: string;
  /** What is shown while no fruit has been tested. */
  nochNichts: string;
  /** The distance of a tested fruit, with {w} for the metres. */
  weite: string;
  /** The title of the list of tested fruits. */
  getestet: string;
  /** The note that the distances are model values. */
  hinweis: string;
}>();

const gewaehlt = ref<number | null>(null);
const getestet = ref<number[]>([]);
const liste = computed<Frucht[]>(() => props.fruechte);
const groesste = computed(() => groessteWeite(liste.value));

function waehlen(index: number): void {
  gewaehlt.value = index;
}

function wind(): void {
  const index = gewaehlt.value;
  if (index === null || getestet.value.includes(index)) return;
  getestet.value = [...getestet.value, index];
}

const aktuell = computed(() => (gewaehlt.value === null ? undefined : liste.value[gewaehlt.value]));
const testbar = computed(() => gewaehlt.value !== null);
</script>

<template>
  <div class="windkanal">
    <p class="windkanal-titel">{{ titel }}</p>
    <p>{{ anleitung }}</p>
    <div class="windkanal-wahl" role="group" :aria-label="titel">
      <button
        v-for="(frucht, index) in liste"
        :key="frucht.name"
        type="button"
        :aria-pressed="gewaehlt === index"
        @click="waehlen(index)"
      >
        {{ frucht.name }}
      </button>
    </div>
    <p class="windkanal-aktion">
      <button type="button" class="windkanal-wind" :disabled="!testbar" @click="wind">{{ windAn }}</button>
    </p>
    <p v-if="getestet.length === 0" aria-live="polite" class="windkanal-leer">{{ nochNichts }}</p>
    <div v-else aria-live="polite">
      <p class="windkanal-untertitel">{{ props.getestet }}</p>
      <ul class="windkanal-liste">
        <li v-for="index in getestet" :key="index">
          <span class="windkanal-name">{{ liste[index]?.name }}</span>
          <span class="windkanal-balken" aria-hidden="true">
            <span :style="{ width: balken(liste[index]?.weite ?? 0, groesste) + '%' }"></span>
          </span>
          <span class="windkanal-zahl">{{ weiteText(weite, liste[index]?.weite ?? 0) }}</span>
        </li>
      </ul>
      <p v-if="aktuell && getestet.includes(gewaehlt ?? -1)" class="windkanal-bau">{{ aktuell.bau }}</p>
    </div>
    <p class="windkanal-hinweis">{{ hinweis }}</p>
  </div>
</template>

<style scoped>
.windkanal {
  margin: 1rem 0;
}

.windkanal-titel {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.windkanal-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.windkanal button {
  min-height: 2.75rem;
  padding: 0.25rem 0.9rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.windkanal button[aria-pressed="true"] {
  background: var(--page-accent);
  border-color: var(--page-accent);
  color: var(--page-on-accent);
  font-weight: 700;
}

.windkanal button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.windkanal-aktion {
  margin: 0.75rem 0;
}

.windkanal-leer,
.windkanal-hinweis {
  color: var(--page-muted);
}

.windkanal-untertitel {
  font-weight: 600;
  margin: 0.5rem 0 0.25rem;
}

.windkanal-liste {
  list-style: none;
  margin: 0;
  padding: 0;
}

.windkanal-liste li {
  display: grid;
  grid-template-columns: 6.5rem 1fr;
  grid-template-areas: "name balken" ". zahl";
  gap: 0.15rem 0.5rem;
  align-items: center;
  padding: 0.25rem 0;
}

.windkanal-name {
  grid-area: name;
  font-weight: 600;
}

.windkanal-balken {
  grid-area: balken;
  display: block;
  height: 1.1rem;
  border: 1px solid var(--page-border);
  background: var(--page-surface);
}

.windkanal-balken span {
  display: block;
  height: 100%;
  background: var(--page-accent);
}

.windkanal-zahl {
  grid-area: zahl;
  color: var(--page-muted);
}

.windkanal-bau {
  margin: 0.5rem 0 0;
}
</style>

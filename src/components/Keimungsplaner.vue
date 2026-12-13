<script setup lang="ts">
// The planner of a germination experiment: two dishes, and for each of three factors (water, light, temperature) two
// settings. The learner sets both dishes so that they differ in the one factor the task asks about. It is the input of
// the task: it emits the settings once all six are chosen, and the explainer draws "Prüfen" and the feedback. Its logic
// is in Keimungsplaner.ts.
import { computed, ref, useId } from "vue";
import { aufgabe, generate } from "./Keimungsplaner.ts";

const props = defineProps<{
  /** One task text per factor, with {gefragt} for the name of the factor asked about. */
  aufgaben: string[];
  /** The names of the three factors: water, light, temperature. */
  faktoren: string[];
  /** The two settings of each factor, for example feucht and trocken. */
  werte: string[][];
  /** The name of a dish with {n} for its number. */
  schale: string;
  /** The messages for the typical mistakes: no difference, more than one difference, another factor. */
  meldungen: string[];
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the planner gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ a: number[]; b: number[] } | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
// the chosen setting of each factor for dish a and dish b; -1 while none is chosen
const auswahl = ref<{ a: number[]; b: number[] }>({ a: [-1, -1, -1], b: [-1, -1, -1] });

function waehlen(schale: "a" | "b", faktor: number, wert: number): void {
  auswahl.value[schale][faktor] = wert;
  const alle = [...auswahl.value.a, ...auswahl.value.b];
  emit("answer", alle.every((v) => v >= 0) ? { a: [...auswahl.value.a], b: [...auswahl.value.b] } : undefined);
}

const schalen = computed(() => [
  { key: "a" as const, name: props.schale.replace("{n}", "1") },
  { key: "b" as const, name: props.schale.replace("{n}", "2") },
]);
</script>

<template>
  <div class="keimungsplaner" :class="{ 'keimungsplaner-geprueft': checked }">
    <p class="keimungsplaner-aufgabe">{{ aufgabe(task, props) }}</p>
    <div class="keimungsplaner-schalen">
      <fieldset v-for="s in schalen" :key="s.key" class="keimungsplaner-schale">
        <legend>{{ s.name }}</legend>
        <div v-for="(faktor, f) in faktoren" :key="faktor" class="keimungsplaner-faktor">
          <span class="keimungsplaner-faktorname" :id="`${id}-${s.key}-${f}`">{{ faktor }}</span>
          <div role="radiogroup" :aria-labelledby="`${id}-${s.key}-${f}`" class="keimungsplaner-optionen">
            <label v-for="(wert, w) in werte[f]" :key="wert">
              <input
                type="radio"
                :name="`${id}-${s.key}-${f}`"
                :checked="auswahl[s.key][f] === w"
                @change="waehlen(s.key, f, w)"
              />
              <span>{{ wert }}</span>
            </label>
          </div>
        </div>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.keimungsplaner-aufgabe {
  font-weight: 600;
}

.keimungsplaner-schalen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.keimungsplaner-schale {
  flex: 1 1 14rem;
  margin: 0;
  padding: 0.5rem 0.75rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}

.keimungsplaner-schale legend {
  padding: 0 0.35rem;
  font-weight: 700;
}

.keimungsplaner-faktor {
  margin-top: 0.5rem;
}

.keimungsplaner-faktorname {
  display: block;
  color: var(--page-muted);
}

.keimungsplaner-optionen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.keimungsplaner-optionen label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.6rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}

.keimungsplaner-optionen input {
  width: 1.25rem;
  height: 1.25rem;
  accent-color: var(--page-accent);
}
</style>

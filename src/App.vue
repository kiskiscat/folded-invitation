<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { packFolds, readFolds, prompts, sample } from './invitation';
const received = ref(readFolds(location.hash));
const fields = ref(received.value ?? [...sample]);
const opened = ref(0);
const invalid = ref(Boolean(location.hash && !received.value));
function openSharedCard() {
  received.value = readFolds(location.hash);
  fields.value = received.value ?? [...sample];
  invalid.value = Boolean(location.hash && !received.value);
  opened.value = 0;
}
onMounted(() => window.addEventListener('hashchange', openSharedCard));
onBeforeUnmount(() => window.removeEventListener('hashchange', openSharedCard));
const url = computed(
  () => location.origin + location.pathname + '#' + packFolds(fields.value),
);
const ready = computed(() => fields.value.every((s) => s.trim().length));
</script>
<template>
  <main>
    <header>
      <small>Paper studio</small>
      <h1>Folded Invitation</h1>
      <p>Three folds, one afternoon together.</p>
    </header>
    <p v-if="invalid" role="alert">This invitation is incomplete. Make a fresh one below.</p>
    <section class="paper">
      <div
        class="fold"
        v-for="(label, i) in prompts"
        :key="label"
        :class="{ open: i < opened }"
      >
        <small>{{ label }}</small>
        <strong>{{ opened > i ? fields[i] : 'Sealed' }}</strong>
      </div>
    </section>
    <div class="row">
      <button @click="opened = opened === 3 ? 0 : opened + 1">
        {{ opened === 3 ? 'Fold again' : 'Unfold next panel' }}
      </button>
      <output>{{ opened }} of 3 open</output>
    </div>
    <section v-if="!received" class="panel">
      <h2>Write your invitation</h2>
      <label v-for="(name, i) in prompts" :key="name">
        {{ name }}
        <input v-model="fields[i]" maxlength="100" />
      </label>
      <a v-if="ready" :href="url" target="_blank" rel="noreferrer">
        Open shareable invitation
      </a>
    </section>
  </main>
</template>
<style scoped>
.paper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: 18px 0;
  perspective: 800px;
}
.fold {
  min-height: 180px;
  padding: clamp(8px, 2vw, 24px);
  background: repeating-linear-gradient(45deg, #ede0cb 0 15px, #e6d6c3 15px 16px);
  border: 1px solid #aa9383;
  overflow-wrap: anywhere;
  box-shadow: inset 3px 0 7px #89694b20;
}
.fold:nth-child(2) {
  background-color: #e4cfbb;
}
.fold.open {
  background: #ffefcf;
  transform-origin: left center;
  animation: unfold-paper 480ms ease-out;
  background-image:
    linear-gradient(110deg, #ab885c2a 0, transparent 12%),
    repeating-linear-gradient(32deg, transparent 0 34px, #b7986d22 35px 36px);
}
@keyframes unfold-paper {
  from {
    transform: rotateY(68deg);
    filter: brightness(0.76);
  }
  to {
    transform: none;
    filter: brightness(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .fold.open {
    animation: none;
  }
}
.fold strong {
  display: block;
  font:
    clamp(1.15rem, 4vw, 2.4rem) Georgia,
    serif;
  margin-top: 30px;
}
</style>

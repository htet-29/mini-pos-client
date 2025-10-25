<script setup>
</script>

<template>
  <header>
    <img
      src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36'><rect width='36' height='36' rx='8' fill='%230ea5a4'/><text x='50%' y='55%' font-size='18' font-family='Arial' fill='white' text-anchor='middle' alignment-baseline='middle'>MM</text></svg>"
      alt="logo" />
    <h1>Minimart POS — Dashboard</h1>
    <div>
      <button onclick="exportAllJSON()">Export JSON</button>
      <button onclick="importJSONPrompt()">Import JSON</button>
      <button onclick="resetAll()">Reset</button>
    </div>
  </header>
</template>

<style lang="scss">

header {
  background: $color-white;
  padding: 1.2rem 2rem;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 1px 4px rgba(2, 6, 23, 0.06);

  img {
    width: 36px;
    height: 36px;
    border: 6px;
  }

  h1 {
    font-size: 1.8rem;
  }

  div {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  button {
    background: $color-accent;
    color: $color-white;
    border: 0;
    padding: .8rem 1.2rem;
    cursor: pointer;
    @include small;

    &:last-child {
      background: #ffe9e9;
      color: #9b1c1c;
    }
  }
}
</style>

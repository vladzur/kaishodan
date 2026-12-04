<template>
  <section
    class="relative flex min-h-[520px] items-center justify-center overflow-hidden bg-brand-navy md:min-h-[800px]"
  >
    <div
      class="absolute inset-0 bg-cover bg-center md:bg-fixed"
      style="background-image: url('/img/kai-shodan.jpg')"
      aria-hidden="true"
    ></div>
    <div
      class="absolute inset-0 bg-linear-to-tr from-brand-indigo/33 to-brand-navy/70"
      aria-hidden="true"
    ></div>
    <div class="relative z-10 flex flex-col items-center px-4 text-center text-white">
      <img src="@/assets/logo_kaishodan.png" alt="Logo de Kai-Shodan" class="h-24 w-auto md:h-36" />
      <h1 class="mt-4 text-4xl font-bold text-brand-gold md:text-6xl">Kai-Shodan</h1>
      <h2 class="mt-2 text-2xl font-semibold md:text-4xl">Jiyukan Villarrica</h2>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MegaMenu from './components/MegaMenu.vue'
import SidebarMenu from './components/SidebarMenu.vue'
import { products } from './data/products'
import { 
  Coffee, 
  CircleDollarSign, 
  Star, 
  Package, 
  BookOpen, 
  Map, 
  LifeBuoy, 
  Plus, 
  X,
  TrendingUp,
  ExternalLink
} from 'lucide-vue-next'

const isDark = ref(false)
const toggleDark = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}

onMounted(() => {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
})

const formatCurrency = (value) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(value)
}

const loading = ref(true)
const selectedProduct = ref(null)
const showModal = ref(false)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 1200)
})

const openProduct = (product) => {
  selectedProduct.value = product
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  setTimeout(() => selectedProduct.value = null, 300)
}

const stats = [
  { label: 'Ventas del Mes', value: '$1,250,000', change: '+15%', positive: true, icon: CircleDollarSign },
  { label: 'Puntos Acumulados', value: '2,450', change: '¡50 pts!', positive: true, icon: Star },
  { label: 'Pedidos Activos', value: '3', change: '1 en camino', positive: true, icon: Package },
]

const features = [
  { title: 'Club de Catadores', desc: 'Masterclass mensuales con productores', icon: BookOpen },
  { title: 'Rutas de Temporada', desc: 'Recorridos temáticos con maridaje', icon: Map },
  { title: 'Asesoría On-Demand', desc: 'Soporte para calidad y torrefacción', icon: LifeBuoy },
]
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-orange-100 via-orange-200 to-orange-300 dark:from-orange-900 dark:via-orange-950 dark:to-black transition-colors duration-500">
    <MegaMenu />
    <SidebarMenu />

    <main class="pt-24 lg:pt-28 px-4 lg:pr-32 pb-24 lg:pb-8 max-w-7xl mx-auto">
      <!-- Hero Section -->
      <section 
        v-motion
        :initial="{ opacity: 0, y: 50 }"
        :enter="{ opacity: 1, y: 0, transition: { duration: 800, ease: 'easeOut' } }"
        class="relative overflow-hidden rounded-[2.5rem] mb-10 shadow-2xl"
      >
        <div class="absolute inset-0 bg-gradient-to-r from-coffee-deep via-coffee-green to-coffee-gold"></div>
        <div class="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]"></div>
        
        <div class="relative px-8 py-12 lg:py-16">
          <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div
              v-motion
              :initial="{ opacity: 0, x: -30 }"
              :enter="{ opacity: 1, x: 0, transition: { delay: 200, duration: 600 } }"
            >
              <p class="text-xs font-bold uppercase tracking-[0.3em] text-coffee-gold mb-2">Bienvenido, Asesor</p>
              <h1 class="text-3xl lg:text-5xl font-black text-white leading-tight">
                Tu conexión con<br>el mejor café
              </h1>
              <p class="mt-3 text-white/80 max-w-lg">
                Explora catálogos exclusivos, gestiona pedidos y monetiza cada interacción con tus clientes.
              </p>
            </div>
            <div 
              class="flex flex-wrap gap-3"
              v-motion
              :initial="{ opacity: 0, scale: 0.8 }"
              :enter="{ opacity: 1, scale: 1, transition: { delay: 400, duration: 500 } }"
            >
              <button class="flex items-center gap-2 px-6 py-3 bg-white text-coffee-deep rounded-xl font-bold hover:bg-coffee-gold hover:text-white transition-all duration-300 shadow-lg">
                <Plus :size="20" /> Nuevo Pedido
              </button>
              <button class="flex items-center gap-2 px-6 py-3 bg-white/20 text-white rounded-xl font-bold hover:bg-white/30 transition-all duration-300 border border-white/30">
                Ver Catálogo <ExternalLink :size="18" />
              </button>
            </div>
          </div>
          
          <!-- Stats Pills -->
          <div class="flex flex-wrap gap-4 mt-8">
            <div 
              v-for="(stat, index) in stats" 
              :key="stat.label" 
              v-motion
              :initial="{ opacity: 0, y: 20 }"
              :enter="{ opacity: 1, y: 0, transition: { delay: 600 + (index * 100), duration: 500 } }"
              class="bg-white/10 backdrop-blur rounded-xl px-5 py-3 border border-white/20"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                  <component :is="stat.icon" class="w-5 h-5 text-white" />
                </div>
                <div>
                  <p class="text-xs text-white/70 uppercase tracking-wider">{{ stat.label }}</p>
                  <p class="text-xl font-black text-white">{{ stat.value }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Grid -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <template v-if="loading">
          <div v-for="i in 3" :key="i" class="bg-white dark:bg-coffee-deep/40 rounded-2xl p-6 shadow-lg">
            <div class="skeleton h-4 w-32 rounded mb-4"></div>
            <div class="skeleton h-10 w-48 rounded mb-2"></div>
            <div class="skeleton h-3 w-40 rounded"></div>
          </div>
        </template>
        <template v-else>
          <div 
            v-for="(stat, index) in stats" 
            :key="stat.label"
            v-motion
            :initial="{ opacity: 0, scale: 0.9 }"
            :enter="{ opacity: 1, scale: 1, transition: { delay: index * 100, duration: 600 } }"
            class="bg-white dark:bg-coffee-deep/40 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-coffee-deep/5"
          >
            <div class="flex items-start justify-between">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-coffee-deep/50">{{ stat.label }}</p>
                <p class="text-3xl font-black text-coffee-deep mt-2">{{ stat.value }}</p>
              </div>
              <div class="w-12 h-12 rounded-xl bg-coffee-gold/10 flex items-center justify-center">
                <component :is="stat.icon" class="w-6 h-6 text-coffee-gold" />
              </div>
            </div>
            <p class="mt-3 text-sm font-bold flex items-center gap-1" :class="stat.positive ? 'text-coffee-green' : 'text-red-500'">
              <TrendingUp v-if="stat.positive" :size="14" /> {{ stat.change }}
            </p>
          </div>
        </template>
      </section>

      <!-- Features Grid -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div 
          v-for="(feature, index) in features" 
          :key="feature.title"
          v-motion
          :visible-once="{ opacity: 1, y: 0, transition: { delay: index * 100 } }"
          :initial="{ opacity: 0, y: 30 }"
          class="bg-white dark:bg-coffee-deep/40 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-coffee-deep/5 group cursor-pointer"
        >
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-coffee-gold to-coffee-deep flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform duration-300">
            <component :is="feature.icon" class="w-7 h-7 text-white" />
          </div>
          <h3 class="text-xl font-black text-coffee-deep">{{ feature.title }}</h3>
          <p class="mt-2 text-coffee-deep/60 text-sm">{{ feature.desc }}</p>
        </div>
      </section>

      <!-- Catalog Section -->
      <section>
        <div class="flex items-center justify-between mb-6">
          <div>
            <p class="text-xs font-bold uppercase tracking-wider text-coffee-deep/50">Selección Especial</p>
            <h2 class="text-2xl font-black text-coffee-deep">Novedades del Origen</h2>
          </div>
          <button class="px-5 py-2 bg-coffee-deep text-white rounded-xl font-bold hover:bg-coffee-gold transition-colors">
            Ver Todo
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <template v-if="loading">
            <div v-for="i in 4" :key="i" class="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div class="skeleton h-48"></div>
              <div class="p-4">
                <div class="skeleton h-4 w-3/4 rounded mb-2"></div>
                <div class="skeleton h-3 w-1/2 rounded"></div>
              </div>
            </div>
          </template>
          <template v-else>
            <div 
              v-for="(product, index) in products" 
              :key="product.id"
              @click="openProduct(product)"
              v-motion
              :visible-once="{ opacity: 1, scale: 1, transition: { delay: index * 100 } }"
              :initial="{ opacity: 0, scale: 0.9 }"
              class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer group"
            >
              <div class="relative h-48 overflow-hidden">
                <img :src="product.image" :alt="product.name" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                <div class="absolute inset-0 bg-gradient-to-t from-coffee-deep/80 to-transparent"></div>
                <span class="absolute top-3 left-3 px-3 py-1 bg-coffee-gold text-white text-xs font-bold rounded-lg">{{ product.roast }}</span>
                <div class="absolute bottom-3 left-3 right-3">
                  <p class="text-white font-bold text-sm line-clamp-2">{{ product.name }}</p>
                </div>
              </div>
              <div class="p-4">
                <p class="text-xs text-coffee-deep/50 uppercase tracking-wider mb-2">{{ product.profile }}</p>
                <div class="flex items-center justify-between">
                  <span class="text-xl font-black text-coffee-deep">{{ formatCurrency(product.price) }}</span>
                  <button class="w-10 h-10 rounded-xl bg-coffee-deep text-white flex items-center justify-center hover:bg-coffee-gold transition-all duration-300 hover:rotate-90">
                    <Plus :size="20" />
                  </button>
                </div>
              </div>
            </div>
          </template>
        </div>
      </section>
    </main>

    <!-- Product Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4" @click.self="closeModal">
          <div class="absolute inset-0 bg-coffee-deep/60 backdrop-blur-sm"></div>
          <div class="relative bg-white dark:bg-coffee-deep rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden">
            <button @click="closeModal" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-coffee-deep/10 flex items-center justify-center hover:bg-coffee-deep hover:text-white transition-colors z-10">
              <X :size="20" />
            </button>
            
            <div v-if="selectedProduct" class="grid grid-cols-1 md:grid-cols-2">
              <div class="relative h-64 md:h-auto overflow-hidden">
                <img :src="selectedProduct.image" :alt="selectedProduct.name" class="w-full h-full object-cover">
              </div>
              <div class="p-6 md:p-8">
                <span class="px-3 py-1 bg-coffee-gold text-white text-xs font-bold rounded-lg">{{ selectedProduct.roast }}</span>
                <h3 class="text-2xl font-black text-coffee-deep mt-3">{{ selectedProduct.name }}</h3>
                <p class="text-coffee-deep/60 mt-2">{{ selectedProduct.description }}</p>
                
                <div class="mt-4 space-y-2">
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-bold text-coffee-deep/50 uppercase">Origen:</span>
                    <span class="text-sm text-coffee-deep">{{ selectedProduct.origin }}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs font-bold text-coffee-deep/50 uppercase">Perfil:</span>
                    <span class="text-sm text-coffee-deep">{{ selectedProduct.profile }}</span>
                  </div>
                </div>
                
                <div class="mt-6 flex items-center justify-between">
                  <span class="text-3xl font-black text-coffee-deep">{{ formatCurrency(selectedProduct.price) }}</span>
                  <button class="flex items-center gap-2 px-6 py-3 bg-coffee-deep text-white rounded-xl font-bold hover:bg-coffee-gold transition-colors">
                    <Plus :size="18" /> Agregar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

:global(.dark) .skeleton {
  background: linear-gradient(90deg, #333 25%, #444 50%, #333 75%);
  background-size: 200% 100%;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from > div:last-child,
.modal-leave-to > div:last-child {
  transform: scale(0.95);
}
</style>

<script setup>
import { ref } from 'vue'
import { 
  Plus, 
  Search, 
  LifeBuoy, 
  ChevronRight, 
  Settings, 
  LogOut,
  Truck
} from 'lucide-vue-next'

const collapsed = ref(false)
const activeAction = ref(null)

const quickActions = [
  { name: 'Nueva Orden', icon: Plus, color: 'bg-coffee-gold' },
  { name: 'Rastrear', icon: Truck, color: 'bg-coffee-green' },
  { name: 'Soporte', icon: LifeBuoy, color: 'bg-coffee-deep' },
]

const setActive = (name) => {
  activeAction.value = name
  setTimeout(() => activeAction.value = null, 300)
}
</script>

<template>
  <!-- Desktop Sidebar -->
  <aside 
    class="fixed right-6 top-28 bottom-6 w-20 transition-all duration-500 hidden lg:flex flex-col items-center py-6 z-40"
    :class="collapsed ? 'w-20' : 'w-24'"
  >
    <div class="glass-sidebar rounded-3xl p-4 flex flex-col items-center gap-4 shadow-2xl h-full">
      <!-- Toggle Button -->
      <button 
        @click="collapsed = !collapsed"
        class="w-12 h-12 rounded-2xl bg-white/50 text-coffee-deep hover:bg-coffee-gold hover:text-white transition-all duration-300 flex items-center justify-center shadow-md"
      >
        <ChevronRight :size="20" class="transition-transform duration-300" :class="collapsed ? 'rotate-180' : ''" />
      </button>

      <!-- Quick Actions -->
      <div class="flex flex-col gap-3 mt-4">
        <button 
          v-for="action in quickActions" 
          :key="action.name"
          @click="setActive(action.name)"
          :class="[
            'group relative w-14 h-14 flex items-center justify-center rounded-2xl transition-all duration-300 transform hover:scale-110',
            action.color,
            activeAction === action.name ? 'scale-90' : ''
          ]"
          :title="action.name"
        >
          <component :is="action.icon" class="w-6 h-6 text-white" />
          
          <!-- Tooltip -->
          <span class="absolute left-full ml-3 px-3 py-1.5 bg-coffee-deep text-white text-xs font-bold rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap shadow-lg z-50">
            {{ action.name }}
            <span class="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-coffee-deep rotate-45"></span>
          </span>
        </button>
      </div>

      <!-- Bottom Section -->
      <div class="mt-auto flex flex-col gap-3 pt-6 border-t border-white/20 w-full">
        <button 
          class="w-12 h-12 flex items-center justify-center rounded-2xl bg-coffee-green/20 text-coffee-green hover:bg-coffee-green hover:text-white transition-all duration-300"
          title="Configuración"
        >
          <Settings :size="20" />
        </button>

        <button 
          class="w-12 h-12 flex items-center justify-center rounded-2xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
          title="Cerrar Sesión"
        >
          <LogOut :size="20" />
        </button>
      </div>
    </div>
  </aside>

  <!-- Mobile Bottom Navigation -->
  <div class="fixed bottom-0 left-0 right-0 lg:hidden z-50">
    <div class="glass-sidebar px-4 py-3 flex items-center justify-around shadow-2xl border-t border-white/30">
      <button 
        v-for="action in quickActions" 
        :key="action.name"
        @click="setActive(action.name)"
        :class="[
          'flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300',
          activeAction === action.name ? 'text-coffee-gold' : 'text-coffee-deep/60'
        ]"
      >
        <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', action.color]">
          <component :is="action.icon" class="w-5 h-5 text-white" />
        </div>
        <span class="text-[10px] font-bold">{{ action.name }}</span>
      </button>

      <button class="flex flex-col items-center gap-1 p-2 rounded-xl text-coffee-deep/60">
        <div class="w-10 h-10 rounded-xl bg-coffee-deep/10 flex items-center justify-center">
          <Settings :size="18" />
        </div>
        <span class="text-[10px] font-bold">Ajustes</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.glass-sidebar {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

:global(.dark) .glass-sidebar {
  background: rgba(30, 30, 30, 0.9);
}
</style>

<script setup>
import { inject, ref } from 'vue'
import { useRouter } from 'vue-router'

const isDark = inject('isDark')
const toggleDark = inject('toggleDark')
const router = useRouter()

const mobileMenuOpen = ref(false)

const menuItems = [
  { name: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', route: '/dashboard' },
  { name: 'Catálogo', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16', route: '/dashboard' },
  { name: 'Pedido Rápido', icon: 'M12 4v16m8-8H4', route: '/dashboard' },
  { name: 'Puntos', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', route: '/dashboard' },
]

const activeItem = ref('Dashboard')

const navigate = (item) => {
  activeItem.value = item.name
  mobileMenuOpen.value = false
  if (item.route) router.push(item.route)
}

const handleLogout = () => {
  sessionStorage.removeItem('vinculo_auth')
  localStorage.removeItem('vinculo_auth')
  router.push('/')
}
</script>

<template>
  <nav class="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-6xl">
    <!-- Main Nav -->
    <div class="glass-nav rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl border border-white/30">
      <!-- Logo -->
      <div class="flex items-center gap-3 group cursor-pointer">
        <div class="w-12 h-12 bg-gradient-to-br from-coffee-deep to-coffee-gold rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <span class="text-2xl font-black text-white">V</span>
        </div>
        <div class="flex flex-col">
          <span class="text-xl font-black text-coffee-deep tracking-tight">VÍNCULO</span>
          <span class="text-[9px] tracking-[0.25em] font-bold text-coffee-green uppercase">Portal de Asesor</span>
        </div>
      </div>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center gap-2">
        <button 
          v-for="item in menuItems" 
          :key="item.name"
          @click="navigate(item)"
          :class="[
            'px-5 py-2.5 rounded-xl transition-all duration-300 text-sm font-bold relative overflow-hidden group',
            activeItem === item.name 
              ? 'bg-coffee-deep text-white shadow-lg' 
              : 'text-coffee-deep/70 hover:bg-coffee-deep/5 hover:text-coffee-deep'
          ]"
        >
          <span class="relative z-10 flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon" />
            </svg>
            {{ item.name }}
          </span>
          <!-- Hover Effect -->
          <div class="absolute inset-0 bg-coffee-gold/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>

      <!-- Right Section -->
      <div class="flex items-center gap-3">
        <!-- Dark Mode Toggle -->
        <button 
          @click="toggleDark" 
          class="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-coffee-deep/5 transition-colors"
          title="Cambiar modo"
        >
          <svg v-if="!isDark" class="w-5 h-5 text-coffee-deep" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
          </svg>
          <svg v-else class="w-5 h-5 text-coffee-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m8.66-9H21m-8 8a8 8 0 110-16 8 8 0 010 16z"/>
          </svg>
        </button>

        <!-- Cart Button -->
        <button class="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-coffee-deep/5 transition-colors group">
          <svg class="w-5 h-5 text-coffee-deep group-hover:text-coffee-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span class="absolute -top-1 -right-1 w-5 h-5 bg-coffee-green text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">2</span>
        </button>

        <!-- User Menu -->
        <div class="relative group">
          <button class="flex items-center gap-2 p-1 rounded-xl hover:bg-coffee-deep/5 transition-colors">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-coffee-gold to-coffee-deep overflow-hidden shadow-md ring-2 ring-white">
              <img src="https://ui-avatars.com/api/?name=Asesor+Cafe&background=D4AF37&color=fff" alt="Profile" class="w-full h-full object-cover">
            </div>
            <svg class="w-4 h-4 text-coffee-deep/50 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          
          <!-- Dropdown -->
          <div class="absolute right-0 top-full mt-2 w-48 py-2 bg-white rounded-xl shadow-2xl border border-coffee-deep/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right">
            <div class="px-4 py-2 border-b border-coffee-deep/10">
              <p class="text-sm font-bold text-coffee-deep">Asesor Café</p>
              <p class="text-xs text-coffee-deep/60">asesor@vinculo.com</p>
            </div>
            <button class="w-full px-4 py-2 text-left text-sm text-coffee-deep/70 hover:bg-coffee-deep/5 hover:text-coffee-deep flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              Mi Perfil
            </button>
            <button class="w-full px-4 py-2 text-left text-sm text-coffee-deep/70 hover:bg-coffee-deep/5 hover:text-coffee-deep flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Configuración
            </button>
            <div class="border-t border-coffee-deep/10 mt-2 pt-2">
              <button @click="handleLogout" class="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                </svg>
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen" 
          class="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center hover:bg-coffee-deep/5 transition-colors"
        >
          <svg class="w-6 h-6 text-coffee-deep" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition name="mobile-menu">
      <div v-if="mobileMenuOpen" class="lg:hidden mt-2 glass-nav rounded-2xl p-4 shadow-2xl border border-white/30">
        <div class="space-y-2">
          <button 
            v-for="item in menuItems" 
            :key="item.name"
            @click="navigate(item)"
            :class="[
              'w-full px-4 py-3 rounded-xl transition-all duration-300 text-sm font-bold flex items-center gap-3',
              activeItem === item.name 
                ? 'bg-coffee-deep text-white' 
                : 'text-coffee-deep/70 hover:bg-coffee-deep/5'
            ]"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon" />
            </svg>
            {{ item.name }}
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.glass-nav {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

:global(.dark) .glass-nav {
  background: rgba(30, 30, 30, 0.8);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

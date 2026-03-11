<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const remember = ref(false)
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)

const validate = () => {
  error.value = ''
  if (!email.value || !/^\S+@\S+\.\S+$/.test(email.value)) {
    error.value = 'Ingresa un correo válido.'
    return false
  }
  if (!password.value || password.value.length < 6) {
    error.value = 'La contraseña debe tener al menos 6 caracteres.'
    return false
  }
  return true
}

const submit = async () => {
  if (!validate()) return
  loading.value = true
  error.value = ''
  
  try {
    await new Promise((r) => setTimeout(r, 800))
    if (remember.value) localStorage.setItem('vinculo_auth', '1')
    else sessionStorage.setItem('vinculo_auth', '1')
    router.push('/dashboard')
  } catch (err) {
    error.value = 'Error al iniciar sesión. Intenta nuevamente.'
  } finally {
    loading.value = false
  }
}

const socialSignIn = (provider) => {
  error.value = ''
  loading.value = true
  setTimeout(() => {
    sessionStorage.setItem('vinculo_auth', '1')
    loading.value = false
    router.push('/dashboard')
  }, 500)
}
</script>

<template>
  <div class="min-h-screen w-full flex bg-gradient-to-br from-orange-400 via-orange-500 to-red-500">
    <!-- Left Panel - Hero (Static) -->
    <div class="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden bg-black/10 backdrop-blur-sm">
      <div class="relative z-10 flex flex-col justify-between p-12 xl:p-16 text-white w-full">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-white text-orange-600 flex items-center justify-center shadow-2xl">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <div>
            <h1 class="text-2xl font-black tracking-tight">VÍNCULO</h1>
            <p class="text-xs text-white/70 uppercase tracking-widest">Portal de Asesor</p>
          </div>
        </div>

        <div class="space-y-6">
          <h2 class="text-5xl xl:text-7xl font-black leading-tight">Gestiona tu negocio de café</h2>
          <p class="text-xl text-white/90 max-w-md font-medium">Acceso exclusivo a catálogos premium, gestión de pedidos y beneficios reales.</p>
        </div>

        <div class="grid grid-cols-3 gap-8 border-t border-white/20 pt-8">
          <div>
            <p class="text-3xl font-black">24/7</p>
            <p class="text-sm text-white/70 mt-1">Soporte</p>
          </div>
          <div>
            <p class="text-3xl font-black">98%</p>
            <p class="text-sm text-white/70 mt-1">Satisfacción</p>
          </div>
          <div>
            <p class="text-3xl font-black">2.4k+</p>
            <p class="text-sm text-white/70 mt-1">Asesores</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Panel - Login Form -->
    <div class="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-6 lg:p-12">
      <div class="w-full max-w-md bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-2xl space-y-8">
        <div class="space-y-2">
          <h2 class="text-3xl font-black text-slate-900">Bienvenido</h2>
          <p class="text-slate-500">Inicia sesión para continuar</p>
        </div>

        <form @submit.prevent="submit" class="space-y-5">
          <div class="space-y-2">
            <label class="block text-sm font-bold text-slate-700">Correo electrónico</label>
            <input 
              v-model="email"
              type="email"
              placeholder="tu@correo.com"
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
            />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-bold text-slate-700">Contraseña</label>
            <input 
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="w-full px-5 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all"
            />
          </div>

          <div v-if="error" class="p-4 bg-red-50 text-red-600 text-sm font-bold rounded-xl border border-red-100">
            {{ error }}
          </div>

          <button 
            type="submit"
            :disabled="loading"
            class="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-2xl shadow-lg shadow-orange-600/20 transition-all duration-300 disabled:opacity-50"
          >
            {{ loading ? 'Iniciando...' : 'Entrar ahora' }}
          </button>
        </form>

        <div class="text-center pt-4">
          <p class="text-sm text-slate-500">
            ¿No tienes cuenta?
            <button class="font-bold text-orange-600 hover:underline">Regístrate</button>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

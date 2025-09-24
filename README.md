# Aplicación Móvil Supersegura con React Native + Expo

Una aplicación móvil moderna y segura construida con React Native y Expo SDK, que incluye autenticación biométrica, social, y manejo inteligente de tokens.

## 🔐 Características de Seguridad

- **Autenticación Biométrica**: Face ID / Touch ID para acceso rápido
- **Autenticación Social**: Google y Facebook OAuth
- **Tokens Seguros**: Refresh automático cada 15 minutos sin intervención del usuario
- **Almacenamiento Seguro**: Expo SecureStore para datos sensibles
- **Persistencia de Sesión**: El usuario no necesita volver a autenticarse

## 🏗️ Arquitectura

### Estructura del Proyecto
```
src/
├── components/       # Componentes reutilizables
├── context/          # Context de autenticación
├── hooks/            # Hooks personalizados
├── navigation/       # Navegación y rutas
├── screens/          # Pantallas de la aplicación
├── services/         # Servicios (API, storage, biométrica)
├── styles/           # Colores y tipografía
└── types/            # Tipos TypeScript
```

### Flujo de Autenticación

1. **Inicio de App**: Verifica tokens en SecureStore
2. **Token Válido**: Auto-refresh y acceso directo
3. **Sin Token**: Pantalla de login
4. **Login Social**: OAuth con Google/Facebook
5. **Biometría**: Acceso rápido con Face ID/Touch ID
6. **Refresh Automático**: Cada 15 minutos en segundo plano

## 🚀 Tecnologías Utilizadas

- **React Native + Expo SDK 53**
- **TypeScript** para type safety
- **React Navigation** para navegación
- **Expo Local Authentication** para biometría
- **Expo Auth Session** para OAuth social
- **Expo SecureStore** para almacenamiento seguro
- **React Context** para estado global
- **Lucide React Native** para iconos

## ⚙️ Configuración

### 1. Configurar OAuth

Actualiza las credenciales en `src/services/authService.ts`:

```typescript
const GOOGLE_CONFIG = {
  clientId: 'TU_GOOGLE_CLIENT_ID',
  scopes: ['profile', 'email'],
};

const FACEBOOK_CONFIG = {
  clientId: 'TU_FACEBOOK_APP_ID',
  scopes: ['public_profile', 'email'],
};
```

### 2. Backend API

Implementa los siguientes endpoints en tu backend:

- `POST /auth/google` - Intercambiar código por tokens
- `POST /auth/facebook` - Intercambiar código por tokens  
- `POST /auth/refresh` - Refresh de tokens

### 3. Ejecutar la App

```bash
npm install
npm run dev
```

## 🔧 Servicios Principales

### AuthService
- Manejo de OAuth con Google y Facebook
- Intercambio de códigos por tokens
- Refresh automático de tokens

### BiometricService  
- Verificación de disponibilidad biométrica
- Autenticación con Face ID/Touch ID
- Detección de tipos de biometría

### SecureStorageService
- Almacenamiento seguro de tokens
- Persistencia de datos de usuario
- Configuración de biometría

## 🎨 Sistema de Diseño

### Colores
- **Primary**: Azul (#8A99FF y variantes)
- **Grey**: Escala de grises completa
- **Success**: Verde para estados exitosos
- **Danger**: Rojo para errores
- **Warning**: Amarillo para advertencias

### Tipografía
- **Headers**: H1-H5 con pesos bold
- **Subtitles**: S1-S2 para subtítulos
- **Body**: B1-B4 para texto general
- **Captions**: C1-C3 para texto pequeño
- **Buttons**: Específicos para botones

## 📱 Pantallas

### LoginScreen
- Botón de biometría (si está configurada)
- Botones de login social (Google/Facebook)
- Diseño moderno con gradientes

### HomeScreen  
- Información del usuario
- Estado de seguridad
- Indicadores visuales

### ProfileScreen
- Configuración de biometría
- Información de cuenta
- Botón de logout

## 🛡️ Características de Seguridad

### Manejo de Tokens
- **Access Token**: Válido por 15 minutos
- **Refresh Token**: Rotación automática
- **Almacenamiento**: Expo SecureStore encriptado
- **Auto-refresh**: Transparente para el usuario

### Biometría
- **Detección automática**: Face ID/Touch ID disponible
- **Fallback**: Login social como respaldo
- **Configuración**: Habilitar/deshabilitar en profile

### Protección de Rutas
- **AuthStack**: Para usuarios no autenticados
- **MainTabs**: Para usuarios autenticados
- **Persistencia**: Mantiene sesión entre reinicios

## 📚 Hooks Personalizados

### useAuth
- Estado global de autenticación
- Métodos de login/logout
- Configuración de biometría

### useSecureStorage
- Wrapper para Expo SecureStore
- Type safety para datos almacenados
- Estados de loading

## 🔄 Estados de la Aplicación

- **Loading**: Inicializando autenticación
- **Unauthenticated**: Mostrar login
- **Authenticated**: Mostrar app principal
- **Biometric Available**: Mostrar opción biométrica

## 📋 Próximos Pasos

1. **Integrar tu Backend**: Reemplazar simulaciones con API real
2. **Personalizar OAuth**: Configurar Google/Facebook Console
3. **Testing**: Implementar tests unitarios y de integración
4. **Analytics**: Agregar tracking de eventos
5. **Push Notifications**: Notificaciones push seguras

## 🤝 Contribución

Esta arquitectura está diseñada para ser escalable y mantenible. Cada servicio es independiente y puede ser extendido según las necesidades del proyecto.
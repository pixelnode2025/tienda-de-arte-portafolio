// Archivo: theme.js

// LÓGICA DE APLICACIÓN INMEDIATA (Previene el parpadeo)
(function initialThemeLoad() {
    const body = document.body;
    const localStorageKey = 'themePreference';

    // Función auxiliar para aplicar el tema
    function applyTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
        } else {
            body.classList.remove('dark-mode');
        }
        // Nota: No se manipulan los íconos aquí, solo las clases.
    }

    // 1. OBTENER EL TEMA INICIAL
    function getInitialTheme() {
        // A. Preferencia guardada (manual)
        const savedTheme = localStorage.getItem(localStorageKey);
        if (savedTheme) {
            return savedTheme;
        }

        // B. Preferencia del navegador (automático)
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }

        return 'light'; // Por defecto, claro
    }

    // APLICAR EL TEMA AL INSTANTE
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);
})();


// LÓGICA DE INTERACCIÓN (Se ejecuta después de que el DOM esté listo)
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const localStorageKey = 'themePreference';

    if (!themeToggle) return; // Salir si el botón no existe

    const icon = themeToggle.querySelector('i');

    // Función auxiliar para aplicar el tema y actualizar el ÍCONO
    function applyThemeAndIcon(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            if (icon) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun'); // Ícono de Sol en modo oscuro (para cambiar a Claro)
            }
        } else {
            body.classList.remove('dark-mode');
            if (icon) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon'); // Ícono de Luna en modo claro (para cambiar a Oscuro)
            }
        }
    }

    // 2. CORREGIR EL ÍCONO AL CARGAR LA PÁGINA (basado en la clase ya aplicada)
    // El tema ya está aplicado por la función de arriba, solo corregimos el ícono.
    const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    applyThemeAndIcon(currentTheme);


    // 3. ESCUCHADOR DE EVENTOS PARA EL BOTÓN (Cambio Manual)
    themeToggle.addEventListener('click', () => {
        const isDarkMode = body.classList.contains('dark-mode');
        const newTheme = isDarkMode ? 'light' : 'dark';

        // Aplicar y guardar
        applyThemeAndIcon(newTheme);
        localStorage.setItem(localStorageKey, newTheme);
    });


    // 4. ESCUCHADOR PARA CAMBIOS DE PREFERENCIA DEL SISTEMA (Automático)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // Solo aplicar si el usuario no ha forzado un tema manualmente
        if (!localStorage.getItem(localStorageKey)) {
            applyThemeAndIcon(e.matches ? 'dark' : 'light');
        }
    });

    const menuToggle = document.querySelector(".menu-toggle");
    const headerInner = document.querySelector(".header-inner");

    if (menuToggle && headerInner) {
        menuToggle.addEventListener("click", () => {
            headerInner.classList.toggle("menu-open");
        });
    }

});
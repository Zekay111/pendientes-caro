#!/bin/bash

# Script de instalación de "Los pendientes de Caro"
# Por Nico con amor 💜

echo ""
echo "✨════════════════════════════════════════✨"
echo "💜  Instalando: Los Pendientes de Caro  💜"
echo "✨════════════════════════════════════════✨"
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado."
    echo "📥 Instalando Node.js..."
    
    # Detectar sistema operativo
    if [[ "$OSTYPE" == "linux-gnu"* ]]; then
        curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
        sudo apt-get install -y nodejs
    else
        echo "⚠️  Por favor instala Node.js manualmente desde: https://nodejs.org/"
        exit 1
    fi
else
    echo "✅ Node.js ya está instalado: $(node -v)"
fi

echo ""
echo "📦 Instalando dependencias..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✨════════════════════════════════════════✨"
    echo "🎉  ¡Instalación completada!             🎉"
    echo "✨════════════════════════════════════════✨"
    echo ""
    echo "Para iniciar el servidor, ejecuta:"
    echo "  npm start"
    echo ""
    echo "O usa el script:"
    echo "  ./start.sh"
    echo ""
else
    echo ""
    echo "❌ Error durante la instalación"
    echo "Por favor verifica los mensajes de error arriba"
    exit 1
fi

pipeline {
  agent any

  environment {
    IMAGE_NAME = 'inventario-express'
    IMAGE_TAG  = "${env.BUILD_NUMBER ?: 'local'}"
  }

  stages {
    stage('Validación y Dependencias') {
      steps {
        echo '1. Validando archivos clave y estableciendo dependencias...'
        sh 'test -f package.json && test -f Dockerfile'
        sh 'npm ci'
      }
    }

    stage('Ejecución de Pruebas') {
      steps {
        echo '2. Ejecutando pruebas automatizadas...'
        sh 'npm test'
      }
    }

    stage('Construcción del Proyecto') {
      steps {
        echo '3. Construyendo / verificando artefacto del proyecto...'
        sh 'npm run build'
      }
    }

    stage('Construcción de Imagen Docker') {
      steps {
        echo "4. Construyendo imagen Docker ${IMAGE_NAME}:${IMAGE_TAG}..."
        sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} -t ${IMAGE_NAME}:latest ."
      }
    }

    stage('Despliegue Simulado') {
      steps {
        echo '5. Simulando despliegue en entorno de pruebas...'
        sh """
          echo "Desplegando ${IMAGE_NAME}:${IMAGE_TAG} en entorno TEST (simulación)..."
          echo "Verificando endpoint simulado: /health -> Sistema de inventario activo"
          echo "Despliegue simulado completado con éxito."
        """
      }
    }
  }

  post {
    success {
      echo 'Pipeline completado sin errores.'
    }
    failure {
      echo 'Pipeline detenido: revise el log de la etapa con fallo.'
    }
  }
}
pipeline {
    agent any

    environment {
        IMAGE_NAME = "snake-game"
    }

    stages {

        stage('Clone Repository') {
            steps {
                git 'https://github.com/cser-arya-vajpai/snake-game-devops.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME% .'
            }
        }

        stage('Load Image into Minikube') {
            steps {
                bat 'minikube image load %IMAGE_NAME%'
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                bat 'kubectl apply -f deployment.yaml'
                bat 'kubectl apply -f service.yaml'
            }
        }
    }
}
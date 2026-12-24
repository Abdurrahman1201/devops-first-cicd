pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
                echo 'GitHub kodlari alindi.'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                bat 'npm test'
            }
        }

        stage('Docker Build') {
            steps {
                bat 'docker build -t devops-first-cicd:v1 .'
            }
        }
    }

    post {
        success {
            echo 'CI Pipeline basariyla tamamlandi!'
        }

        failure {
            echo 'CI Pipeline basarisiz oldu!'
        }
    }
}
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

        stage('Docker Deploy') {
            steps {
                bat '''
                    @echo off
                    for /f "delims=" %%i in ('docker ps -aq -f "name=devops-first-cicd-container"') do docker rm -f %%i

                    docker run -d --name devops-first-cicd-container -p 3001:3000 devops-first-cicd:v1

                    if errorlevel 1 exit /b 1

                    timeout /t 5 /nobreak >nul

                    curl.exe --fail http://localhost:3001/health

                    if errorlevel 1 exit /b 1
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline basariyla tamamlandi!'
        }

        failure {
            echo 'CI/CD Pipeline basarisiz oldu!'
        }
    }
}
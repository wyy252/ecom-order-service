@Library('ecom-shared-lib') _

ciPipeline(
    serviceName: 'ecom-order-service',
    imageName: '3020244252/ecom-order-service',
    dockerCredentialsId: 'dockerhub-creds',
    buildCommand: 'npm ci && npm run lint && npm run build',
    testCommand: 'npm test',
    devDeployCommand: 'docker rm -f ecom-order-service-dev || true && docker run -d --name ecom-order-service-dev -p 3102:3002 $IMAGE_NAME:$BUILD_TAG_NAME',
    stagingDeployCommand: 'docker rm -f ecom-order-service-staging || true && docker run -d --name ecom-order-service-staging -p 3202:3002 $IMAGE_NAME:$BUILD_TAG_NAME',
    prodDeployCommand: 'docker rm -f ecom-order-service-prod || true && docker run -d --name ecom-order-service-prod -p 3302:3002 $IMAGE_NAME:$BUILD_TAG_NAME'
)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 048628c4be1645eeb91edef736f029dc8a8904cab7c6ead7328cb634fb02bc99
title: Exposing an API Service to the Internet with Basic Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_exposing_an_api_service_to_the_internet_with_basic_authentication_241397.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_exposing_an_api_service_to_the_internet_with_basic_authentication_241397.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dea897f6cb3543eaebb7e6cd7c0e25a8baf77caca5ab6c5c7480fd0ef02ff58
description: Order Management Plus allows you to configure credentials on AWS and protect the configured credentials from the rest of the application in a way that is not accessible by any user.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Exposing an API Service to the Internet with Basic Authentication

Order Management Plus allows you to configure credentials on AWS and protect the configured credentials from the rest of the application in a way that is not accessible by any user.

According to some service provider’s security policies, all credentials must be maintained by the customer SI team. This means that the credentials Order Management Plus uses to access the customer ESB need to be configured not by the Support team, but by a person appointed by the customer SI. Incoming calls from external systems to Order Management Plus have configurable authorization and authentication.

To expose an API service to the Internet with basic authentication:

1. Ensure you have the following in place:
    
    - Nginx Ingress Controller deployed to the environment namespace (see ingress-nginx role in the vof\_xom\_deployment repo)
    - External DNS service deployed to the environment namespace (see external-dns role in the vof\_xom\_deployment repo)
    - For non-HELM deployments only, Expose Controller deployed to the environment namespace (see exposecontroller role in the vof\_xom\_deployment repo)
    
    To deploy the above, run provision-ingress-nginx playbook, for example, with the provision-ingress-nginx.sh shell script.
2. For non-HELM deployments, update the environment repository project-services.yaml.j2 and/or product-services.yaml.j2 for the service you want to expose as the following:
    
    ```
    - name: inbound-interface
    version: 2505
    scale: 1
    labels:
    - expose=true
    authentication: basic
    ```
3. Make sure the Jenkinsfile has the following code to apply labels to the services. This will be required for Expose Controller to automatically create an Ingress in the future, and basic authentication annotations for the ingress:
    
    ```
    for ( service in productServices.services ) {
     withAWS(region: "$region") {
      s3Download file: "${service.name}-${service.version}-kubernetes.yml", bucket: "vof-thor-builds", path: "thor-${service.version}/${service.name}-${service.version}-kubernetes.yml", force:true
     }
     sh "kubectl apply --namespace=${namespace} -f ${service.name}-${service.version}-kubernetes.yml"
     sh "kubectl scale deployment ${service.name} --replicas=${service.scale} --namespace=${namespace}"
     if ( service.annotations != null ) {
      for ( annotation in service.annotations ) {
      sh "kubectl annotate services --overwrite --namespace=${namespace} ${service.name} ${annotation}"
      }
     }
     if ( service.labels != null ) {
      for ( label in service.labels ) {
       sh "kubectl label services ${service.name} ${label} --namespace=${namespace} --overwrite"
      }
     }
     if ( service.authentication == "basic" ) {
      sh "sleep 5"
      sh "kubectl delete secret --namespace=${namespace} --ignore-not-found ${service.name}-basic-auth-secret"
      sh "cp ./${envSubRepoPath}/config/secrets/${service.name}-auth /tmp/auth"
      sh "rm -f /tmp/auth"
      sh "kubectl annotate ingress ${service.name} nginx.ingress.kubernetes.io/auth-type=basic --namespace=${namespace} --overwrite"
      sh "kubectl annotate ingress ${service.name} nginx.ingress.kubernetes.io/auth-secret=basic-auth-secret --namespace=${namespace} --overwrite"
     }
    }
    ```
    
    Repeat the above for both productServices and projectServices loops.
4. Create <env\_repo>/config/secrets/<service.name>-basic-auth-secret:
    
    ```
    cd <env_repo>/config/secrets
    htpasswd -c <service.name>-basic-auth-secret <username1>
    htpasswd <service.name>-basic-auth-secret <username2>
    ...
    htpasswd <service.name>-basic-auth-secret <usernameN>
    ```
    
    The Jenkinsfile is updated to create a Kubernetes secret from the auth file.
5. Encrypt secrets, commit, and push the environment repository to the Git repository.
6. Run the build and deployment.
7. Verify the ingress rule has been created and annotated to use the basic authentication:
    
    ```
    # kubectl get ingress inbound-interface -n sit2-ta -o yaml                                                                             
    apiVersion: extensions/v1beta1
    kind: Ingress
    metadata:
     annotations:
      ...
      nginx.ingress.kubernetes.io/auth-secret: <service_name>-basic-auth-secret
      nginx.ingress.kubernetes.io/auth-type: basic
     ...
     name: <service_name>
     namespace: <namespace>
     resourceVersion: "80030451"
     ...
    spec:
     rules:
     - host: <service_name>.<env>.<project>.xom.vloc-dev.com
      http:
       paths:
       - backend:
        serviceName: inbound-interface
        servicePort: 80
    status:
     loadBalancer:
      ingress:
       - hostname: xxxxxxxxxxxx.us-west-2.elb.amazonaws.com
    ```
8. Verify the Route53 DNS record has been successfully created:
    
    ```
    # dig <service_name>.<env>.<project>.xom.vloc-dev.com
    ```
9. Create an authentication string from the username and password in step 4:
    
    ```
    echo -n "<username>:<password>" | openssl base64 -e
    ```
10. Verify that basic authentication working:
    
    ```
    curl -H "Authorization:Basic <authentication_string>" https://<service_name>.<env>.<project>.xom.vloc-dev.com/health
    ```
    
    This returns code 200. Repeating the same step but without Authorisation:Basic header should result in code 401.
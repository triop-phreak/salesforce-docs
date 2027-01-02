---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7ac0406a46b193ae09ff20538e5381662e56d371d411fac27d994ddd2658d4ef
title: Configuring Ingress in Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/configure-ingress.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0dbd4c6a5ee03120025626e378159fff8b9d865022d0c55a853c422b30cf09c
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "3.0"
latest: true
---
---
product: Runtime Fabric
version: 3.0
is-latest-version: true
keywords: ingress, Anypoint Runtime Fabric, HTTP route template, ingress resource template, Anypoint Runtime Manager
---

# Configuring Ingress in Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure ingress in Anypoint Runtime Fabric to give a Mule application a URL that a client calls.
Install the routing implementation, apply one template, and select the host, subdomain, and path in
Anypoint Runtime Manager.

## How Ingress Reaches a Mule Application in Runtime Fabric

Ingress is the connection from a caller to a Mule application on Anypoint Runtime Fabric. The caller
is a person or another system that uses the application’s URL. The caller doesn’t run as a pod in
the Kubernetes cluster. An HTTP or HTTPS request for that URL arrives at the host name in the URL.
An ingress controller, the OpenShift router, or a Gateway API Gateway accepts the request and sends
it to the application service in the cluster.

A template (HTTP route template or ingress resource template) names the host, the path, and the
routing resource for that URL. Install the ingress controller, OpenShift router, or Gateway on the
cluster, and then apply the template, before you deploy the applications that use it. When you
deploy an application, Runtime Fabric creates the routing resource in the application namespace.
Applications you deployed earlier keep the routing they already have.

## Configure Ingress for a Mule Application in Runtime Fabric

Configure ingress for a Mule application on Anypoint Runtime Fabric in this order.

1.  Install the routing implementation on the cluster.

    - For a Kubernetes Ingress, install an
      [ingress controller](https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/).

    - For an OpenShift Route, use the OpenShift router.

    - For a Gateway API HTTPRoute, create the Gateway on the cluster and configure the Gateway to
      accept HTTPRoutes from the application namespace.

2.  Apply one template on the cluster.

    - The HTTP route template creates a Kubernetes Ingress, an OpenShift Route, or a Gateway API
      HTTPRoute. This template sets `ingressClassName` to the controller class name, such as
      `nginx`, and omits the `rtf-` prefix.  
      See [Configuring Ingress with HTTP Route-Template Custom Resource in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource)

    - An ingress resource template creates a Kubernetes Ingress. This template sets
      `ingressClassName` to a name that starts with `rtf-`, such as `rtf-nginx`, so the Runtime
      Fabric agent treats the ingress as a template.  
      See [Configuring Ingress Resource Template in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration)

      If both templates publish the same base endpoint, the HTTP route template takes precedence and
      the ingress resource template is the fallback.

3.  Create the TLS secret when the template sets `secretName`. For an OpenShift Route or a Gateway
    API HTTPRoute, grant the Runtime Fabric agent access to create that resource before you deploy.

    Create the secret from:

    - [Create the TLS Secret for an HTTP route template](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource#create-the-tls-secret)

    - [Create the TLS Secret for an ingress resource template](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration#create-the-tls-secret)  
      Grant
      agent access in
      [Grant the Agent Access to Create Routes](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource#grant-the-agent-access).

4.  In Anypoint Runtime Manager, select the host, subdomain, and path from the applied template, and
    deploy the Mule application.  
    See [Configuring Ingress Endpoints for a Mule Application in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints).

## See Also

- [Configuring Ingress with HTTP Route-Template Custom Resource in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource)

- [Configuring Ingress Resource Template in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration)

- [Configuring Ingress Endpoints for a Mule Application in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints)

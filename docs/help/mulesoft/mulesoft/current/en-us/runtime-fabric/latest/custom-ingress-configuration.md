---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 298fd6d62d83aeb9f4e816907f3100e76eca82bc28397a8b3d92a7520b400952
title: Configuring Ingress Resource Template in Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/custom-ingress-configuration.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3127762b0b38c0fcb85fa5fd81430c246f06e5809a183bcc643a5a87b805f98a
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
keywords: ingress resource template, Kubernetes Ingress, Anypoint Runtime Fabric, ingressClassName, TLS
---

# Configuring Ingress Resource Template in Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure an ingress resource template to give a Mule application deployment a Kubernetes ingress.
Apply this template when the cluster already uses an ingress resource template, so Anypoint Runtime
Manager can offer the host and path when you deploy the application. For a new configuration, use an
[HTTP route template](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource) to create a Kubernetes ingress, an OpenShift
Route, or a Gateway API HTTPRoute.

On the cluster, complete these tasks in order:

- [Prepare the cluster](#before-you-begin) for a Kubernetes Ingress.

- [Add placeholder properties](#template-placeholders) in the template and in Anypoint Runtime
  Manager.

- [Apply the ingress resource template](#apply-the-ingress-resource-template) on the cluster.

- [Create the TLS secret](#create-the-tls-secret) when the template sets `secretName`.

- [Set the endpoint in Runtime Manager](#set-the-endpoint-in-runtime-manager) and deploy the
  application to Runtime Fabric.

- [Change a template](#change-a-template) that applications already use.

- [Troubleshoot the ingress resource](#troubleshoot-ingress-resources) when the endpoint does not
  respond.

## Before You Begin

On the cluster where Anypoint Runtime Fabric runs, install the routing implementation that matches
the resource in the template:

- For a Kubernetes Ingress, install an
  [ingress controller](https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/).

This template creates a Kubernetes ingress only.

Apply the template before you deploy the applications that use it. Runtime Fabric uses the template
for deployments you create after that apply. Deployments that already exist keep their current
routing resources.

> [!IMPORTANT] The ingress controller included with Google Kubernetes Engine (GKE) provisions a
> separate HTTP load balancer for each application by default.
>
> An AWS Application Load Balancer does the same unless the template sets the `group.name`
> annotation. See
> [Application load balancing on Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html).

## How the Ingress Resource Template Works

Use an ingress resource template on Anypoint Runtime Fabric in this order.

1.  On the cluster, complete the installation in [Before You Begin](#before-you-begin).

2.  On the cluster, apply one ingress resource template in the namespace where Runtime Fabric is
    installed.

3.  Runtime Fabric publishes the endpoints from that template to Anypoint Runtime Manager.

4.  In Anypoint Runtime Manager, select one or more endpoints and set the path and subdomain when
    the template includes them.

5.  Deploy the application. Runtime Fabric creates the Ingress in the application namespace.

![An administrator applies an ingress resource template](/mulesoft/current/en-us/runtime-fabric/latest/_images/ingress-diagram.png)

More than one ingress resource template can exist in the Runtime Fabric namespace. Each template can
name a different ingress controller. A template can include TLS, a custom host, and placeholder
values.

The template is a Kubernetes Ingress. Runtime Fabric treats that Ingress as a template when
`spec.ingressClassName` starts with `rtf-`, for example `rtf-nginx`. The ingress controller ignores
a class name with that prefix. The controller discovers an Ingress whose class name is the vendor
name, such as `nginx` or `haproxy`.

> [!NOTE] The `kubernetes.io/ingress.class` annotation is deprecated in Kubernetes 1.18 and later.
> Use `spec.ingressClassName`. See
> [Improvements to the Ingress API in Kubernetes 1.18](https://kubernetes.io/blog/2020/04/02/improvements-to-the-ingress-api-in-kubernetes-1.18/#deprecating-the-ingress-class-annotation).

A template can include more than one path for a host. Runtime Manager shows the first path rule for
that host.

## Placeholder Properties

Put placeholders in the template file on the cluster. Runtime Fabric replaces the placeholders when
the application deploys. An ingress resource template uses literal strings, and the strings are
lowercase. An HTTP route template uses Handlebars placeholders such as `{{ .ApplicationName }}`. See
[Placeholder Properties for an HTTP route template](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource#http-route-template-placeholders).

Placeholders are optional. Use a placeholder when the template and the Runtime Manager endpoint use
a value that changes with each deployment.

Runtime Fabric replaces `app-name` in the host with the application name. The replacement keeps each
endpoint name unique when the subdomain is not a wildcard.

The table lists the other placeholders. Use a placeholder in a path, host, annotation, or label.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Placeholder</th><th>Where to Use It</th><th>Example</th></tr></thead><tbody><tr><td><p><code>business-group-id</code></p></td><td><p>Path, host, annotation, or label</p></td><td><p><code>business: business-group-id</code> on a label</p></td></tr><tr><td><p><code>environment-id</code></p></td><td><p>Path, host, annotation, or label</p></td><td><p><code>environment: environment-id</code> on a label</p></td></tr><tr><td><p><code>unique-id</code></p></td><td><p>Path, annotation, or label</p></td><td><p><code>path: /app-name-unique-id.com</code></p></td></tr></tbody></table>

Use `unique-id` when two business groups deploy applications that share a name. In the path,
`app-name-unique-id.com` produces an endpoint such as `app-name-7jkbic.com`. The `unique-id`
placeholder is available in Runtime Fabric 1.12.28 and later.

## Apply the Ingress Resource Template

On the cluster, apply one ingress resource template in the namespace where Anypoint Runtime Fabric
is installed. The example sets `metadata.namespace` to `rtf`. Replace `rtf` with the Runtime Fabric
namespace.

1.  Copy the example into a YAML file and set the namespace, endpoints, and routing fields for the
    cluster.

2.  Apply the file from a machine that can access the cluster.

    ```bash
    kubectl apply -f <template-file.yaml>
    ```

    If the template is invalid, the Kubernetes API server returns an error and the command fails.

After you apply the template, read it from the cluster:

```bash
kubectl describe ingress <ingress-name> -n rtf
```

### Example for networking.k8s.io/v1

Apply this file on the cluster to create an Ingress for each endpoint. The final template varies
with the controller and the routing rules. Review the documentation for the ingress controller.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: example-rtf-ingress
  namespace: rtf #(1)
  labels:
spec:
  ingressClassName: rtf-nginx #(2)
  tls: #(3)
    - hosts:
        - app-name.example.com
      secretName: example-tls
  rules:
    - host: app-name.example.com #(4)
      http:
        paths: #(5)
          - pathType: Prefix
            path: / #(6)
            backend: #(7)
              service:
                name: service-name
                port:
                  name: service-port
```

1.  Place the template in the `rtf` namespace. Replace `rtf` with the Runtime Fabric namespace.

2.  Set `ingressClassName` to a name that starts with `rtf-`, for example `rtf-nginx`. Runtime
    Fabric uses the prefix to recognize the object as a template. The agent consumes the template.
    The ingress controller ignores the prefixed class name.

3.  TLS is optional. When the TLS section sets `secretName`, create that TLS secret in the Runtime
    Fabric namespace. See [Create the TLS Secret](#create-the-tls-secret).

4.  Runtime Fabric replaces `app-name` with the application name at deploy time.

5.  A template can include multiple paths for a host. Runtime Manager shows the first path rule for
    the host.

6.  Runtime Fabric replaces `path` with the value in the Path field when you
    [configure the endpoint for a Mule application](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints#configure-ingress-for-a-mule-app).
    The string `path` is not a placeholder.

7.  The service name satisfies Kubernetes validation. Set the backend port to a port name. If the
    template sets a port number other than 8081, set the port to 8081 or use a port name.

For path-based routing, configure the ingress controller for that routing. For an Nginx example, see
[Path-based Nginx Ingress Routing Example for Runtime Fabric on Self-Managed Kubernetes](https://help.salesforce.com/s/articleView?id=001116839&type=1).

## Create the TLS Secret

On the cluster, create a TLS secret in the namespace where Anypoint Runtime Fabric is installed when
a routing resource in the template sets `secretName`. The Ingress example uses `example-tls`. See
[TLS in a Kubernetes Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/#tls).

Apply this Secret in that namespace. The `rtf.mulesoft.com/synchronized: "true"` label makes Runtime
Fabric create, update, and delete the secret in each application namespace. The same label
replicates any secret from the Runtime Fabric agent namespace into the application namespace at
deployment.

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: example-tls
  namespace: rtf
  labels:
    rtf.mulesoft.com/synchronized: "true"
data:
  tls.crt: base64 encoded cert
  tls.key: base64 encoded key
type: kubernetes.io/tls
```

1.  Save the Secret as a YAML file. Set `metadata.namespace` to the Runtime Fabric namespace.

2.  Apply the file on the cluster.

    ```bash
    kubectl apply -f example-tls.yaml
    ```

If the secret omits the label, update the secret in each application namespace.

## Set the Endpoint in Runtime Manager

In Anypoint Runtime Manager, select the host, subdomain, and path from the applied ingress resource
template, and then deploy the Mule application. Runtime Manager lists the endpoints after you apply
the template. Set the path and subdomain when the template includes them.

Select the host, subdomain, and path in
[Configuring Ingress Endpoints for a Mule Application in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints#configure-ingress-for-a-mule-app).
Apply the ingress resource template on the cluster before those steps. Type a placeholder from
[Placeholder Properties](#template-placeholders) in the host or path when the endpoint uses a value
that changes with each deployment.

## Change a Template That Applications Already Use

On the cluster, edit the ingress resource template and apply the file again. Runtime Fabric keeps
the routing resources it already created.

Redeploy the Mule application from Anypoint Runtime Manager to apply the template change. If you
change a base endpoint, remove the previous endpoint and add the new endpoint during that redeploy.
For an ingress resource template, the host in the template is the endpoint in Anypoint Runtime
Manager.

## Troubleshoot Ingress Resources

Use these checks when a Mule application on Anypoint Runtime Fabric has an ingress endpoint and
requests to that endpoint fail.

### The Application Deploys and the Endpoint Does Not Respond

The Mule application deploys in Anypoint Runtime Manager, and requests to the endpoint receive no
response from the application.

1.  Verify that the application listens on port 8081:

    ```bash
    kubectl port-forward -n <namespace> svc/<app-name> 8081:8081
    ```

2.  Verify that the application responds to HTTP requests on that port:

    ```bash
    curl -v http://127.0.0.1:8081/
    ```

    A response from this command shows that the Mule application is listening. A missing response
    shows that the failure is in the application.

3.  Verify that an Ingress exists for the application service:

    ```bash
    kubectl get ingress -n <namespace>
    ```

4.  Verify that the Service exists:

    ```bash
    kubectl get svc -n <namespace>
    ```

    When the Service is missing, read the Runtime Fabric agent logs:

    ```bash
    kubectl logs -n rtf <agent-pod-name> -f
    ```

### The Ingress Exists and Requests Return 404

Runtime Fabric creates an Ingress in the cluster, and requests to the endpoint return HTTP 404.

1.  Read the Ingress and the Service:

    ```bash
    kubectl get ingress -n <app-namespace>
    kubectl get svc -n <app-namespace>
    ```

    A healthy result names the Ingress host and address, and the Service exposes port 8081.

2.  Read the Ingress and confirm that the host, path, and annotations match the deployment:

    ```bash
    kubectl get ing -n <app-namespace> <ingress-resource-name> -o yaml
    ```

    The Ingress `spec` includes the application host, the path, the backend service, and the TLS
    secret when the template sets one. For example:

    ```yaml
    apiVersion: networking.k8s.io/v1
    kind: Ingress
    metadata:
      labels:
        ingress.rtf.mulesoft.com/svcName: myapp
    spec:
      ingressClassName: nginx
      rules:
        - host: myapp.example.com
          http:
            paths:
              - backend:
                  service:
                    name: myapp
                    port:
                      number: 8081
                path: /
                pathType: Prefix
      tls:
        - hosts:
            - myapp.example.com
          secretName: example-tls
    ```

3.  Read the application pod logs and confirm the listener port:

    ```bash
    kubectl logs -f -n <app-namespace> <app-pod-name> -c app
    ```

    The log line `Listening for connections on 'http://0.0.0.0:8081'` shows that the application
    listens on port 8081. Match that port to the Service port from the first step.

4.  When the port matches, read the application logs again and confirm that the application receives
    requests from the ingress controller.

### The AWS Load Balancer Does Not Route the Request

The application and the endpoint deploy, and requests still fail to reach the application through an
AWS Application Load Balancer.

When the cluster uses the AWS Load Balancer Controller, set `spec.ingressClassName` to `rtf-alb` in
the ingress resource template. The controller uses `spec.ingressClassName` to discover the Ingress
and create a Layer 7 load balancer for the annotations on that Ingress.

## See Also

- [Configuring Ingress in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress)

- [Configuring Ingress with HTTP Route-Template Custom Resource in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource)

- [Configuring Ingress Endpoints for a Mule Application in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58cc439b703deeb9fa3c0d9c31460546334351965bccabfeb5fa05c5261f4a6a
title: Configuring Ingress with HTTP Route-Template Custom Resource in Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/configure-ingress-http-resource.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-http-resource
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5764f6fe06d2c2ee6c835833d4e3898e6a343121c28ced985c999e1c738d64d6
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
keywords: HTTP route template, HTTPRouteTemplate, ingress, Anypoint Runtime Fabric, OpenShift Route, Gateway API, Kubernetes Ingress
---

# Configuring Ingress with HTTP Route-Template Custom Resource in Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure ingress with an HTTP route template to give each Mule application deployment in its own
Kubernetes ingress, OpenShift Route, or Gateway API HTTPRoute. Apply the template on the cluster so
Anypoint Runtime Manager can offer the host, path, and subdomain when you deploy the application.
Use an [ingress resource template](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration) when the cluster already uses that
template to create a Kubernetes ingress.

On the cluster, complete these tasks in order:

- [Prepare the cluster](#before-you-begin) for a Kubernetes Ingress, an OpenShift Route, or a
  Gateway API HTTPRoute.

- [Add placeholder properties](#http-route-template-placeholders) in the template and in Anypoint
  Runtime Manager.

- [Apply the HTTP route template](#apply-the-http-route-template) on the cluster.

- [Create the TLS secret](#create-the-tls-secret) when the template sets `secretName`.

- [Grant the agent access](#grant-the-agent-access) to create an OpenShift Route or a Gateway API
  HTTPRoute.

- [Set the endpoint in Runtime Manager](#set-the-endpoint-in-runtime-manager) and deploy the
  application to Runtime Fabric.

- [Change a template](#change-a-template) that applications already use.

## Before You Begin

On the cluster where Anypoint Runtime Fabric runs, install the routing implementation that matches
the resource in the template:

- For a Kubernetes Ingress, install an
  [ingress controller](https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/).

- For an OpenShift Route, use the OpenShift router.

- For a Gateway API HTTPRoute, create the Gateway on the cluster and configure the Gateway to accept
  HTTPRoutes from the application namespace.

Apply the template before you deploy the applications that use it. Runtime Fabric uses the template
for deployments you create after that apply. Deployments that already exist keep their current
routing resources.

## How the HTTP Route Template Works

Use an HTTP route template on Anypoint Runtime Fabric in this order.

1.  On the cluster, complete the installation in [Before You Begin](#before-you-begin).

2.  On the cluster, apply one `HTTPRouteTemplate` in the namespace where Runtime Fabric is
    installed.

3.  Runtime Fabric publishes the endpoints from that template to Anypoint Runtime Manager.

4.  In Anypoint Runtime Manager, select one or more endpoints and set the path and subdomain when
    the template includes them.

5.  Deploy the application. Runtime Fabric creates the Ingress, Route, or HTTPRoute in the
    application namespace.

![An HTTP route template on the cluster publishes base endpoints to Runtime Manager](/mulesoft/current/en-us/runtime-fabric/latest/_images/ingress-http-diagram.png)

The template includes two fields.

- `baseEndpoints`  
  Endpoints for the routing resources in the template. Runtime Fabric synchronizes these endpoints
  with the Anypoint control plane.

- `resources`  
  A list of strings. Each string declares one routing resource: a Kubernetes Ingress, an OpenShift
  Route, or a Gateway API HTTPRoute. Add subdomain, path, header, or rate-limiting rules in that
  resource. The ingress controller, OpenShift router, or Gateway enforces the rules.

From a machine that can access the cluster, read the custom resource definition:

```bash
kubectl get crd httproutetemplates.rtf.mulesoft.com -o yaml
```

## Placeholder Properties

Put placeholders in the template file on the cluster. Runtime Fabric replaces the placeholders when
the application deploys. An HTTP route template uses Handlebars placeholders, such as
`{{ .ApplicationName }}`. Put the same placeholders in the `resources` list of the template and in
the host or path of a public endpoint in Anypoint Runtime Manager. An ingress resource template uses
literal strings such as `app-name`. See
[Placeholder Properties for an ingress resource template](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration#template-placeholders).

Placeholders are optional. Use a placeholder when the template and the Runtime Manager endpoint use
a value that changes with each deployment.

<table><colgroup><col> <col></colgroup><thead><tr><th>Property</th><th>Description</th></tr></thead><tbody><tr><td><p><code>{{ .ResourceName }}</code></p></td><td><p>Unique routing resource name that Runtime Fabric generates</p></td></tr><tr><td><p><code>{{ .ApplicationName }}</code></p></td><td><p>Application deployment name</p></td></tr><tr><td><p><code>{{ .Namespace }}</code></p></td><td><p>Namespace of the Mule application deployment</p></td></tr><tr><td><p><code>{{ .Service.Name }}</code></p></td><td><p>Backend service name of the application deployment</p></td></tr><tr><td><p><code>{{ .Service.PortName }}</code></p></td><td><p>Backend service port name of the application deployment</p></td></tr><tr><td><p><code>{{ .Service.Port }}</code></p></td><td><p>Backend service port number of the application deployment</p></td></tr><tr><td><p><code>{{ .Host }}</code></p></td><td><p>Host from the public endpoint of the application deployment</p></td></tr><tr><td><p><code>{{ .Path }}</code></p></td><td><p>Path from the public endpoint of the application deployment</p></td></tr><tr><td><p><code>{{ .OrganizationID }}</code></p></td><td><p>Organization ID of the application deployment</p></td></tr><tr><td><p><code>{{ .EnvironmentID }}</code></p></td><td><p>Environment ID of the application deployment</p></td></tr><tr><td><p><code>{{ .UniqueID }}</code></p></td><td><p>Unique ID for the application URL</p></td></tr></tbody></table>

In the template file, set the routing resource name to `{{ .ResourceName }}` when a deployment has
more than one endpoint. Kubernetes requires unique resource names in a namespace. If you omit this
placeholder, set a unique name in the template. Names can repeat across namespaces. See
[When to use multiple namespaces](https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/#when-to-use-multiple-namespaces).

Include this fragment in `spec.resources` in the template file. Apply the complete template in
[Apply the HTTP Route Template](#apply-the-http-route-template).

```yaml
resources:
  - |
    apiVersion: networking.k8s.io/v1
    kind: Ingress
    metadata:
      name: {{ .ResourceName }}
```

For an application deployment named `myapp`, Runtime Fabric names the Ingress resource
`myapp-2048497571`.

In the same `resources` list, use `{{ .ApplicationName }}` where the template needs the deployment
name:

```yaml
resources:
  - |
    apiVersion: networking.k8s.io/v1
    kind: Ingress
    metadata:
      labels:
        app-name: {{ .ApplicationName }}
```

Use `{{ .UniqueID }}` to build a unique URL when two business groups deploy applications that share
a name. In the path of the template, `/api/{{ .UniqueID }}.com` produces a path such as
`/api/7jkbic.com`.

> [!NOTE] Runtime Fabric replaces placeholders in the `resources` list when it generates the
> Ingress, Route, or HTTPRoute.

Runtime Manager replaces these placeholders in the public endpoint fields. For an HTTP route
template, type `{{ .ApplicationName }}` in the host or path. Runtime Manager keeps an `app-name`
string as literal text. An ingress resource template still replaces `app-name` with the application
name.

> [!IMPORTANT] For an application named `test-app`, Runtime Manager keeps the public endpoint
> `[https://test-app.testrtf.com/app-name](https://test-app.testrtf.com/app-name)`.
>
> To put the application name in the URL, use
> `[https://test-app.testrtf.com/{{](https://test-app.testrtf.com/{{) .ApplicationName }}`, or the
> segment your template expects.

## Apply the HTTP Route Template

On the cluster, apply one HTTP route template in the namespace where Anypoint Runtime Fabric is
installed. The examples set `metadata.namespace` to `rtf`. Replace `rtf` with the Runtime Fabric
namespace.

Choose the example that matches the routing resource you installed in
[Before You Begin](#before-you-begin).

1.  Copy one example into a YAML file and set the namespace, endpoints, and routing fields for the
    cluster.

2.  Apply the file from a machine that can access the cluster.

    ```bash
    kubectl apply -f <template-file.yaml>
    ```

    If the template is invalid, the Kubernetes API server returns an error and the command fails.

### Example for Kubernetes Ingress

Apply this file on the cluster to create an Ingress for each endpoint.

```yaml
apiVersion: rtf.mulesoft.com/v1
kind: HTTPRouteTemplate
metadata:
  name: example-template-ingress
  namespace: rtf
spec:
  baseEndpoints: #(1)
    - https://*.example.com
    - https://example.com
  resources: #(2)
    - |
      apiVersion: networking.k8s.io/v1
      kind: Ingress
      metadata:
        name: {{ .ResourceName }}
        namespace: {{ .Namespace }}
        labels:
        annotations:
      spec:
       ingressClassName: nginx
       tls:
       - hosts:
         - {{ .Host }}
         secretName: testsecret-tls
       rules:
       - host: {{ .Host }} #(3)
         http:
            paths:
            - pathType: Prefix
              path: {{ .Path }} #(4)
              backend:
                service:
                  name: {{ .Service.Name }}
                  port:
                    name: {{ .Service.PortName }}
```

1.  Hosts or domains for the public endpoints on the Mule application deployment

2.  One or more Kubernetes routing resources, such as an Ingress

3.  Host or domain from the public URL of the Mule application

4.  Path from the public URL of the Mule application

> [!NOTE] Runtime Fabric reads each entry in `resources` as a string. Set `ingressClassName` to the
> class name the controller uses. Omit an `rtf-` prefix from that name.

The Ingress in this example refers to a TLS secret named `testsecret-tls`. Create that secret in
[Create the TLS Secret](#create-the-tls-secret).

After you deploy the application, Runtime Fabric creates one Ingress in the application namespace
for each endpoint. For a deployment named `myapp` and the host `myapp.example.com`, Runtime Fabric
creates this Ingress. The host `example.com` gets a second Ingress with the same rules and its own
name.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  annotations:
    meta.helm.sh/release-name: myapp
    meta.helm.sh/release-namespace: c07871d0-bfa6-4998-ac9f-a45fdc944a9c
  creationTimestamp: "2025-01-10T17:08:41Z"
  generation: 1
  labels:
    app.kubernetes.io/managed-by: Helm
  name: myapp-1699085749
  namespace: c07871d0-bfa6-4998-ac9f-a45fdc944a9c
  resourceVersion: "45959978"
  uid: ee20766e-0d6e-4d19-8770-08250458d659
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
                  name: http
            path: /
            pathType: Prefix
  tls:
    - hosts:
        - myapp.example.com
      secretName: testsecret-tls
```

### Example for OpenShift Routes

Apply this file on the cluster when the template creates an OpenShift Route. This example stores the
TLS key and certificate in the Route inside the template file. The Kubernetes Ingress example names
a TLS secret. Create that secret when the routing resource sets `secretName`.

Grant the Runtime Fabric agent access to create Routes in
[Grant the Agent Access to Create Routes](#grant-the-agent-access) before you deploy.

```yaml
apiVersion: rtf.mulesoft.com/v1
kind: HTTPRouteTemplate
metadata:
  name: example-template-openshiftroute
  namespace: rtf
spec:
  baseEndpoints:
    - https://example.com/
  resources:
    - |
      apiVersion: route.openshift.io/v1
      kind: Route
      metadata:
        name: {{ .ResourceName }}
        namespace: {{ .Namespace }}
      spec:
        host: {{ .Host }}
        path: {{ .Path }}
        to:
          kind: Service
          name: {{ .Service.Name }}
        tls:
          termination: edge
          key: |-
            -----BEGIN PRIVATE KEY-----
            [...]
            -----END PRIVATE KEY-----
          certificate: |-
            -----BEGIN CERTIFICATE-----
            [...]
            -----END CERTIFICATE-----
          caCertificate: |-
            -----BEGIN CERTIFICATE-----
            [...]
            -----END CERTIFICATE-----
```

### Example for Kubernetes Gateway API

Apply this file on the cluster when the template creates a Gateway API HTTPRoute. On the cluster,
create the Gateway named in `parentRefs` and configure the Gateway to accept HTTPRoutes from the
application namespace. This example uses a Gateway named `cluster-gateway`.

Grant the Runtime Fabric agent access to create HTTPRoutes in
[Grant the Agent Access to Create Routes](#grant-the-agent-access) before you deploy.

```yaml
apiVersion: rtf.mulesoft.com/v1
kind: HTTPRouteTemplate
metadata:
  name: example-template-gateway
  namespace: rtf
spec:
  baseEndpoints:
    - https://example.com
  resources:
    - |
      apiVersion: gateway.networking.k8s.io/v1
      kind: HTTPRoute
      metadata:
        name: {{ .ResourceName }}
        namespace: {{ .Namespace }}
      spec:
        parentRefs:
          - kind: Gateway
            name: cluster-gateway
        hostnames:
          - {{ .Host }}
        rules:
          - matches:
              - path:
                  type: PathPrefix
                  value: {{ .Path }}
            backendRefs:
              - name: {{ .Service.Name }}
                port: {{ .Service.Port }}
```

## Create the TLS Secret

On the cluster, create a TLS secret in the namespace where Anypoint Runtime Fabric is installed when
a routing resource in the template sets `secretName`. The Ingress example uses `testsecret-tls`. See
[TLS in a Kubernetes Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/#tls).

Apply this Secret in that namespace. The `rtf.mulesoft.com/synchronized: "true"` label makes Runtime
Fabric create, update, and delete the secret in each application namespace.

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: testsecret-tls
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
    kubectl apply -f testsecret-tls.yaml
    ```

If the secret omits the label, update the secret in each application namespace.

## Grant the Agent Access to Create Routes

On the cluster, before you deploy, authorize the `rtf-agent` service account to create the OpenShift
Route or Gateway API HTTPRoute that the template declares. Apply a Role and RoleBinding in each
application namespace, or apply a ClusterRole and ClusterRoleBinding.

In the example, `<app-ns>` is the namespace of the Mule application. `<rtf-agent-ns>` is the
namespace of the `rtf-agent` service account. Adjust the `apiGroups` and `resources` for the routing
resource you create.

1.  Save the Role and RoleBinding as YAML files.

2.  Apply both files on the cluster.

    ```bash
    kubectl apply -f rtf-manage-routes-role.yaml
    kubectl apply -f rtf-manage-routes-binding.yaml
    ```

Role:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: rtf-manage-routes
  namespace: <app-ns>
rules:
  - apiGroups:
      - route.openshift.io
    resources:
      - routes
      - routes/custom-host
    verbs:
      - "*"
```

RoleBinding:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: manage-routes
  namespace: <app-ns>
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: Role
  name: rtf-manage-routes
subjects:
  - kind: ServiceAccount
    name: rtf-agent
    namespace: <rtf-agent-ns>
```

## Set the Endpoint in Runtime Manager

In Anypoint Runtime Manager, select the host, subdomain, and path from the applied HTTP route
template, and then deploy the Mule application. Runtime Manager lists the endpoints after you apply
the template. Set the path and subdomain when the template includes them.

![Runtime Manager lists the base endpoints from the HTTP route template in the host field for the deployment](/mulesoft/current/en-us/runtime-fabric/latest/_images/rtf-ingress-rtm.png)

Select the host, subdomain, and path in
[Configuring Ingress Endpoints for a Mule Application in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints#configure-ingress-for-a-mule-app).
Apply the HTTP route template on the cluster before those steps. Type a placeholder from
[Placeholder Properties](#http-route-template-placeholders) in the host or path when the endpoint
uses a value that changes with each deployment.

## Change a Template That Applications Already Use

On the cluster, edit the HTTP route template and apply the file again. Runtime Fabric keeps the
routing resources it already created.

Redeploy the Mule application from Anypoint Runtime Manager to apply the template change. If you
change a base endpoint, remove the previous endpoint and add the new endpoint during that redeploy.
For an HTTP route template, a base endpoint is an entry in `baseEndpoints`.

## See Also

- [Configuring Ingress in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress)

- [Configuring Ingress Resource Template in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/custom-ingress-configuration)

- [Configuring Ingress Endpoints for a Mule Application in Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/configure-ingress-endpoints)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 547b48fc5e3764c5182dadbd5410af630b1f84aae3368be6bafa9e7fd59aa7db
title: Configuring Ingress for Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/2.6/custom-ingress-configuration.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/2.6/custom-ingress-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f3260c4b917e7bca01e75fa7e8deed92061adb197c29c2ab15b37384ae03141
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
---
product: Runtime Fabric
version: 2.6
---

# Configuring Ingress for Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!IMPORTANT] This content refers to configuring ingress on Runtime Fabric for versions 1.10 and
> later. Refer to the documentation for versions 1.8 or 1.9 for previous ingress configuration
> instructions.

Anypoint Runtime Fabric enables you to specify custom Ingress configurations using an ingress
resource template. In a template, similar to a
[Kubernetes ingress spec](https://kubernetes.io/docs/concepts/services-networking/ingress/), you can
specify annotations, ingress class name, and HTTP and HTTPS rules.

If you do not apply an ingress resource template for an application, you can’t add ingress endpoints
when you deploy it.

> [!IMPORTANT] The ingress controller included with Google Kubernetes Engine (GKE) provisions a
> separate HTTP load balancer per application by default.
>
> AWS Application Load Balancers have similar behavior unless you use the `group.name` annotation.
> Refer to
> [Application load balancing on Amazon EKS](https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html)
> for details.

## Benefits of Custom Ingress Resource Templates

Using custom ingress resource templates in Runtime Fabric enables you to take advantage of native
Kubernetes ingress configuration functionality, including support for:

- Multiple ingress configurations per application

- Multiple ingress controllers within the same Runtime Fabric instance

- TLS and HTTPS configuration

- Custom URL naming

- URL parameter placeholders

## How Ingress Resources Templates Work in Runtime Fabric

The following diagram provides an overview of how to use ingress resource templates in Runtime
Fabric:

![Diagram shows the ingress template workflow in Runtime Fabric](/mulesoft/current/en-us/runtime-fabric/2.6/_images/ingress-diagram.png)

1.  An IT admin configures an ingress controller.

2.  An IT admin creates or modifies an ingress resource template using the necessary parameters.
    Various ingress controllers operate differently. Review your ingress controller documentation
    and adjust your annotations accordingly.

3.  An IT admin applies the template using `kubectl apply` commands.

4.  From the applied template, Runtime Fabric creates placeholder URI domains and propagates the
    ingress configuration in Anypoint Runtime Manager as a template for all application deployments.

5.  A Mule application developer uses Runtime Manager to configure an application for deployment by
    selecting an available host, an optional subdomain, and a path combination, as specified in the
    ingress template.

6.  Runtime Fabric receives the application deployment request and uses the ingress configurations
    from the template to create a corresponding ingress object in the cluster.

## Example Ingress Resource Templates

The following examples illustrate how to modify a Kubernetes ingress spec to create a Runtime Fabric
ingress-resource template.

Use the API version appropriate to your Kubernetes version:

- Kubernetes v1.19 or later:

  - networking.k8s.io/v1

  - networking.k8s.io/v1beta1

    For Kubernetes v1.22 and later, the `extensions/v1beta1` and `networking.k8s.io/v1beta1` API
    versions of Ingress are not available.

- Kubernetes v1.18 and earlier:

  - only networking.k8s.io/v1beta1

### networking.k8s.io/v1

> [!NOTE] This template is a simplified version of the configuration. The final configuration of the
> template can vary depending on the controller and ingress routing rules you use. Review the
> documentation for your ingress controller carefully.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: example-rtf-ingress
  namespace: rtf (1)
  labels:
spec:
  ingressClassName: rtf-nginx (2)
  tls: (3)
  - hosts:
      - app-name.example.com
    secretName: example-tls
  rules:
  - host: app-name.example.com (4)
    http:
      paths: (5)
      - pathType: Prefix
        path: / (6)
        backend: (7)
          service:
            name: service-name
            port:
              name: service-port
```

Note the following about this example:

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The template must be placed in the <code>rtf</code> namespace.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>ingressClassName must be prefixed with <code>rtf-</code>, for example, <code>rtf-nginx</code>.<div><p>Runtime Fabric uses the <code>rtf-</code> prefix to recognize the object as a template. Templates with <code>rtf-</code> prefix in the <code>spec.ingressClassName</code> field or in the <code>kubernetes.io/ingress.class</code> annotation are consumed by the Runtime Fabric agent only and not by the actual ingress controller. Ingress controllers discover only those resources with a <code>spec.ingressClassName</code> value that use the vendor-specific name, for example, <code>nginx</code> or <code>haproxy</code>.</p></div></td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>TLS is optional.<div><p>If you add the TLS section with a <code>secretName</code> attribute, you must ensure that you also create the referred TLS secret in the <code>rtf</code> namespace.</p></div></td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>The <code>app-name</code> placeholder parameter is replaced with the actual app name when you deploy the application. It helps to ensure that each endpoint name is unique if there is not a wildcard in the subdomain.</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>A template can include multiple paths for a host, but Runtime Manager displays only the first path rule for the host.</td></tr><tr><td><i data-value="6"></i><b>6</b></td><td>The <code>path</code> parameter value is replaced by the value you add in the <strong>Path</strong> field when you <a href="#configure-ingress-for-a-mule-application">configure ingress for a Mule application</a>. Note that <code>path</code> is not a placeholder.</td></tr><tr><td><i data-value="7"></i><b>7</b></td><td>These placeholder values are required for Kubernetes validation, but the actual values are not used by Runtime Fabric.</td></tr></tbody></table>

For a path-based routing ingress template, consult your ingress controller documentation and
configure it accordingly. For an example using Nginx, see
[Path-based Nginx Ingress Routing Example for Runtime Fabric on Self-Managed Kubernetes](https://help.salesforce.com/s/articleView?id=001116839&type=1).

### networking.k8s.io/v1beta1

```yaml
apiVersion: networking.k8s.io/v1beta1
kind: Ingress
metadata:
  name: example-rtf-ingress
  namespace: rtf (1)
  labels:
spec:
  ingressClassName: rtf-nginx (2)
  tls: (3)
  - hosts:
      - app-name.example.com
    secretName: example-tls
  rules:
    - host: app-name.example.com (4)
      http:
        paths: (5)
        - path: / (6)
          pathType:
          backend: (7)
            serviceName: service-name
            servicePort: 80
```

Note the following about this example:

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The template must be placed in the <code>rtf</code> namespace.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>ingressClassName must be prefixed with <code>rtf-</code>, for example, <code>rtf-nginx</code>.<div><p>Runtime Fabric uses the <code>rtf-</code> prefix to recognize the object as a template. Templates with <code>rtf-</code> prefix in the <code>spec.ingressClassName</code> field or in the <code>kubernetes.io/ingress.class</code> annotation are consumed by the Runtime Fabric agent only and not by the actual ingress controller. Ingress controllers discover only those resources with a <code>spec.ingressClassName</code> value that use the vendor-specific name, for example, <code>nginx</code> or <code>haproxy</code>.</p></div></td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>TLS is optional.<div><p>If you add the TLS section with a <code>secretName</code> attribute, you must ensure that you also create the referred TLS secret in the <code>rtf</code> namespace.</p></div></td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>The <code>app-name</code> placeholder parameter is replaced with the actual app name when you deploy the application. It helps to ensure that each endpoint name is unique if there is not a wildcard in the subdomain.</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>A template can include multiple paths for a host, but Runtime Manager displays only the first path rule for the host.</td></tr><tr><td><i data-value="6"></i><b>6</b></td><td>The <code>path</code> parameter value is replaced by the value you add in the <strong>Path</strong> field when you <a href="#configure-ingress-for-a-mule-application">configure ingress for a Mule application</a>. Note that <code>path</code> is not a placeholder.</td></tr><tr><td><i data-value="7"></i><b>7</b></td><td>These placeholder values are required for Kubernetes validation, but the actual values are not used by Runtime Fabric.</td></tr></tbody></table>

For a path-based routing ingress template, consult your ingress controller documentation and
configure it accordingly. For an example using Nginx, see
[Path-based Nginx Ingress Routing Example for Runtime Fabric on Self-Managed Kubernetes](https://help.salesforce.com/s/articleView?id=001116839&type=1).

### Template Placeholders

The following placeholders are optional. If you use a placeholder, replace it in the appropriate
location in the template. Placeholders must be lowercase.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name of Placeholder</th><th>Location</th><th>Example Value</th></tr></thead><tbody><tr><td><p><code>business-group-id</code></p></td><td><p><code>path</code>, <code>host</code>, <code>annotation, labels</code></p></td><td><div><div><div><pre><code data-lang="yaml">labels:
  business:
  business-group-id</code></pre></div></div></div></td></tr><tr><td><p><code>environment-id</code></p></td><td><p><code>path</code>, <code>host</code>, <code>annotation, labels</code></p></td><td><div><div><div><pre><code data-lang="yaml">labels:
  environment:
  environment-id</code></pre></div></div></div></td></tr><tr><td><p><code>unique-id</code></p></td><td><p><code>path</code>, <code>annotation, labels</code></p></td><td><div><div><div><pre><code data-lang="yaml">path: /app-name-unique-id.com</code></pre></div></div></div></td></tr></tbody></table>

Use the `unique-id` placeholder to create a unique application URL. This is useful if you want to
deploy two applications with same name from different business groups. For example, if you use
`app-name-unique-id.com` in the `path` section of the ingress template, the resulting endpoint will
be similar to `app-name-7jkbic.com`.

> [!NOTE] The `unique-id` placeholder is available in Runtime Fabric version 1.12.28 and later.

## Using TLS in the Ingress Template

To use TLS in the ingress template, you must create a TLS secret. See the
[Kubernetes TLS documentation](https://kubernetes.io/docs/concepts/services-networking/ingress/#tls)
for details.

You can use the `rtf.mulesoft.com/synchronized=true` label to configure Runtime Fabric to
synchronize any TLS secret updates to all application namespaces, for example:

```none
apiVersion: v1
kind: Secret
metadata:
  name: testsecret-tls
  namespace: <agent-namespace>
  labels:
    rtf.mulesoft.com/synchronized=true
data:
  tls.crt: base64 encoded cert
  tls.key: base64 encoded key
type: kubernetes.io/tls
```

Applying this label to your secret enables your ingress controller to immediately apply the updated
TLS material into application namespaces. If you don’t add this label, you must manually update the
secret in each namespace.

> [!NOTE] You can use the synchronization mechanism to replicate any secret from the Runtime Fabric
> agent namespace into the application namespace upon deployment.

## Modify an Existing Ingress Template

You can modify existing ingress templates even if they were already used for application
deployments. Note that already created ingress objects based on this template are not updated if you
modify the template.

To update existing ingresses with the template changes, you have to perform a redeployment of the
Mule application. For example, if you update the base domain which requires to change the endpoint
for the ingress template, you must remove the old endpoint and add the new one as part of the
application redeployment.

Other changes take effect once the `ServiceResourceWatcher`, a component of the Runtime Fabric
agent, processes the existing services after detecting changes in the ingress template. Therefore,
restart the Runtime Fabric agent immediately after any changes to the ingress template to ensure all
services are reconciled.

## Configure Ingress for a Mule Application Deployment in Runtime Fabric

To configure ingress, complete the following tasks:

1.  Create an ingress resource template and apply it in the cluster.

2.  Configure ingress for a Mule application.

### Before You Begin

Before configuring ingress in Runtime Fabric, you must set up an ingress controller. See the
[Kubernetes documentation](https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/)
for a list of ingress controllers.

### Create an Ingress Resource Template and Apply it in the Cluster

Use one of the [example templates](#example-ingress-resource-templates) to create an ingress
resource.

1.  Copy the example template into a new file and modify it according to the notes.

2.  Include a `.yaml` extension in the file name.

3.  To apply an ingress template, run:

    ```copy
    kubectl apply -f <TEMPLATE_FILENAME.yaml>
    ```

If there is an issue in the template, Kubernetes `api-server` returns an error and the command
fails.

After you apply a template successfully, you can view it with:

```copy
kubectl describe ingress [Ingress Name] -n rtf
```

### Configure Ingress for a Mule Application

You configure ingress for an application when you deploy it to Runtime Fabric using Runtime Manager.
Available hosts and paths for an application come from the ingress resource template configured by
the Runtime Fabric administrator.

You can also use this procedure to deploy a test application to validate your ingress resource
template.

> [!NOTE] The following provides an overview of how to configure ingress for an application. Refer
> to [Deploy a Mule Application to Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/2.6/deploy-to-runtime-fabric) for complete deployment
> instructions. If you are using the Mule Maven plugin to deploy applications to Runtime Fabric, the
> deployment settings parameter `publicUrl` in the block `http` can accept a comma-delimited string
> of multiple endpoints. For more information, see
> [deploymentSettings Parameters Reference](https://docs.mulesoft.com/mule-runtime/latest/deploy-to-rtf#deploymentsettings-parameters-reference).

1.  Navigate to Runtime Manager and follow the documentation to deploy an application to Runtime
    Fabric.

2.  Select **Ingress**.

3.  From the **Host** drop-down list, select a host for the application.

4.  If the hostname uses a wildcard, add a subdomain in the **Subdomain** field.

    The **Subdomain** field is only available if the hostname uses a wildcard.

5.  In the **Path** field, add a URL path to the application’s endpoint:

    ![The host and path fields are populated for the endpoint](/mulesoft/current/en-us/runtime-fabric/2.6/_images/rtf-ingress-endpoint.png)

6.  To preview the endpoint, click the generated preview link.

7.  To add additional endpoints, click **\+ Add Endpoint**.

8.  When ready, click **Deploy application**.

## Existing Ingress Configurations Translated Post-Upgrade

When upgrading to Runtime Fabric version 1.10, the upgrade process automatically translates any
existing ingress ConfigMaps to the ingress resource template format, including annotations, path,
namespace, and host parameters. Review the following table to determine if any action is required
after upgrading.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Runtime Fabric Pre-upgrade</th><th>Runtime Fabric Upgraded</th><th>Action Required</th><th>TLS Support</th></tr></thead><tbody><tr><td><p>No domains configured and no ingress-ConfigMap applied</p></td><td><p>No template is generated automatically after the upgrade</p></td><td><p>Create a template. See <a href="#create-an-ingress-resource-template-and-apply-it-in-the-cluster">Create an Ingress Resource Template and Apply it in the Cluster</a>.</p></td><td><p>-</p></td></tr><tr><td><p>No domains configured, but a valid ingress-ConfigMap applied</p></td><td><p>Generated template will contain <code>*</code> for hosts and will contain the path and annotations from the previous ingress-ConfigMap</p></td><td><p>Edit the <code>host</code> field in the generated template to provide a valid host/domain for deploying applications in Runtime Manager</p></td><td><p>No TLS section added by default</p></td></tr><tr><td><p>Valid domains configured, but no ingress-ConfigMap applied</p></td><td><p>Generated templates will contain one host per domain per template and will include <code>/app-name</code> in the path for each template</p></td><td><p>No immediate action is required unless the domains use <code>https://</code>; in this case, configure a TLS secret in the template corresponding to the HTTPS domain</p></td><td><p>For domains that have <code>https://</code>, the template corresponding to that domain will have a TLS section without a secret attribute</p></td></tr><tr><td><p>Valid domains configured and a valid ingress-ConfigMap applied</p></td><td><p>Generated templates will contain one host per domain per template and will include all the paths and annotations from the previous ingress-ConfigMap</p></td><td><p>No immediate action required, unless the domains use <code>https://</code>; in this case, configure a TLS secret in the template corresponding to the HTTPS domain</p></td><td><p>For domains that have <code>https://</code>, the template corresponding to that domain will have a TLS section without a secret attribute</p></td></tr></tbody></table>

## Troubleshooting Ingress Issues

If you encounter errors when attempting to use ingress for Runtime Fabric, troubleshoot them as
follows.

### Mule App Deployed But Cannot Access Its Endpoint

Scenario: You successfully deploy a Mule application in Runtime Manager, but you cannot access the
application’s endpoint.

To troubleshoot this issue:

1.  Verify that the application is listening on port 8081:

    ```copy
    kubectl port-forward -n [NAMESPACE] svc/<APP_NAME> 8081:8081
    ```

2.  Verify that the application is running and responding to HTTP requests:

    ```copy
    curl -v \http://127.0.0.1:8081/
    ```

    This helps determine if the API access issue is on the Mule app itself.

3.  Validate that an ingress resource exists for that application service:

    ```copy
    kubectl get ingress -n [NAMESPACE]
    ```

4.  Validate that the service was created:

    ```copy
    kubectl get svc -n [NAMESPACE]
    ```

If not, check the Runtime Fabric agent logs:

-

```copy
kubectl logs -n rtf [AGENT_POD_NAME] -f
```

If the service and ingress object look healthy, see additional troubleshooting tasks.

### Ingress Resource Created in Cluster But Cannot Access Its Endpoint

Scenario: Runtime Fabric successfully creates an ingress resource in the cluster but you cannot
access the application’s endpoint due to a 404 error.

To troubleshoot this issue:

1.  Verify the ingress and service resources:

    ```copy
    kubectl get ingress -n<APP-NAMESPACE>
    kubectl get svc -n<APP-NAMESPACE>
    ```

    The results should be similar to:

    \# kubectl get ingress -n<APP-NAMESPACE> NAME CLASS HOSTS ADDRESS PORTS AGE <INGRESS\_RESOURCE>
    <INGRESS> <HOSTNAME>.com <HOST IP> 80, 443 7m3s

    # kubectl get svc -n<APP-NAMESPACE>

    NAME TYPE CLUSTER-IP EXTERNAL-IP PORT(S) AGE <SERVICE-NAME> ClusterIP <CLUSTER IP> <none>
    8081/TCP,8082/TCP,5701/TCP 8m5s

2.  Check the ingress resource for your app to ensure that the HTTP path in the resource,
    annotations, and host are correctly rendered:

    ```copy
    kubectl get ing -n<APP-NAMESPACE> <INGRESS-RESOURCE-NAME> -oyaml
    ```

    The results should be similar to:

    ```yaml
    # kubectl get ing -n<APP-NAMESPACE> <INGRESS-RESOURCE-NAME> -oyaml
    apiVersion: extensions/v1beta1
    kind: Ingress
    metadata:
      labels:
        ingress.rtf.mulesoft.com/svcName: <APP_NAME>
        ingress.rtf.mulesoft.com/svcVersion: <UUID>
    …
    …
    spec:
      ingressClassName: <INGRESS-CLASS>
      rules:
      - host: myapp.example.com
        http:
          paths:
          - backend:
              serviceName: myapp
              servicePort: 8081
            path: /
            pathType: Prefix
      tls:
      - hosts: myapp.example.com
        secretName: example-tls
    status:
      loadBalancer:
        ingress:
        - hostname: <hostname>
    ```

3.  Check the application pod logs to ensure that you’ve configured the correct listening port:

    ```copy
    kubectl logs -f -n<APP-NAMESPACE> <APP-POD-NAME> -c app
    ```

    The results should be similar to:

    \# kubectl logs -f -n<<APP-NAMESPACE> <APP-POD> -c app
    ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    - Starting app '<APP\_NAME>' +
      ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ \[2021-07-29
      21:22:37.842\] INFO QueueXaResourceManager \[ArtifactDeployer.start.01\] \[event: \]: Starting
      ResourceManager \[2021-07-29 21:22:37.842\] INFO QueueXaResourceManager
      \[ArtifactDeployer.start.01\] \[event: \]: Started ResourceManager \[2021-07-29 21:22:37.846\]
      INFO AbstractLifecycleManager \[ArtifactDeployer.start.01\] \[event: \]: Starting Bean:
      org.mule.runtime.module.extension.internal.runtime.config.ConfigurationProviderToolingAdapter-HTTP\_Listener\_config
      \[2021-07-29 21:22:37.859\] INFO GrizzlyHttpServer \[ArtifactDeployer.start.01\] \[event: \]:
      Listening for connections on 'http://0.0.0.0:8081' \[2021-07-29 21:22:37.874\] INFO
      FlowConstructLifecycleManager \[ArtifactDeployer.start.01\] \[event: \]: Starting flow:
      sample-json-backendFlow \[2021-07-29 21:22:38.171\] INFO AbstractLifecycleManager
      \[ArtifactDeployer.start.01\] \[event: \]: Starting Bean: listener \[2021-07-29 21:22:38.178\]
      INFO LogUtil \[ArtifactDeployer.start.01\]:

4.  In the logs, verify that the listener port matches the service port discovered in Step 1.

5.  If the port is correct, check the application logs to verify that the application is receiving
    requests from the ingress controller.

### Ingress Resource Not Recognized by AWS Application Load Balancer

Scenario: When using an AWS ALB, you can’t access an application’s endpoint, even though you
successfully deployed the application and endpoint.

If you’re using AWS Load Balancer Controller for ingress, you must specify the
`kubernetes.io/ingress.class: rtf-alb` annotation in the template, _not_
`ingressClassName: rtf-alb`. AWS Load Balancer Controller requires the `ingress.class` annotation to
discover and create L7 load balancers for deployed ingress resources for those annotations.

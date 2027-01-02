---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Installing Runtime Fabric on OpenShift

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can install Anypoint Runtime Fabric as a Kubernetes (K8s) operator in these platforms:

- Red Hat OpenShift Service on AWS

- Microsoft Azure Red Hat OpenShift

- Red Hat OpenShift Dedicated

- Red Hat OpenShift on IBM Cloud

- Self-managed Red Hat OpenShift editions (Platform Plus, OCP, Kubernetes engine)

## Install Runtime Fabric on Red Hat OpenShift

When you install Runtime Fabric on Red Hat OpenShift, you’ll:

1.  Create a Runtime Fabric using Runtime Manager

2.  Create a namespace for Runtime Fabric

3.  Create a Docker pull secret for pulling the Runtime Fabric component images

4.  Optionally, configure shared tenancy

5.  Install the Runtime Fabric operator and restrict the namespaces that it manages

6.  Configure the Runtime Fabric operator

7.  Complete the remaining installation steps to validate your Runtime Fabric and configure ingress

Runtime Fabric also supports OpenShift routes, refer to
[Configure OpenShift Routes](configure-openshift-routes) documentation.

## Before You Begin

Before installing Runtime Fabric on Red Hat OpenShift, ensure that:

- You have reviewed the architecture and requirements outlined in Runtime Fabric on Self-Managed
  Kubernetes

- You have reviewed the network requirements

- You have installed and configured a supported Red Hat OpenShift Kubernetes environment with:

  - A supported Kubernetes version

  - An ingress controller to send external requests to applications

- You have privileged user permissions to complete the installation process

- You have access to these URLs needed for Red Hat OpenShift registry:

  - `registry.connect.redhat.com` (See the
    [Red Hat Container Registry Authentication](https://access.redhat.com/articles/RegistryAuthentication))

  - `[https://rhc4tp-prod-z8cxf-image-registry-us-east-1-evenkyleffocxqvofrk.s3.dualstack.us-east-1.amazonaws.com](https://rhc4tp-prod-z8cxf-image-registry-us-east-1-evenkyleffocxqvofrk.s3.dualstack.us-east-1.amazonaws.com)`

## Kubernetes Version Compatibility

The version of the Runtime Fabric operator available in OperatorHub depends on the Kubernetes
version of your OpenShift cluster. A newer operator version doesn’t appear in OperatorHub if your
cluster’s Kubernetes version is below the minimum version that operator requires.

<table><colgroup><col> <col></colgroup><thead><tr><th>Runtime Fabric Operator</th><th>Supported Kubernetes Versions</th></tr></thead><tbody><tr><td><p>3.0.277</p></td><td><p>1.32.x, 1.33.x, 1.34.x, 1.35.x</p></td></tr><tr><td><p>3.0.102</p></td><td><p>1.31.x, 1.32.x, 1.33.x, 1.34.x</p></td></tr></tbody></table>

For the complete list of supported Kubernetes versions for each release, see
[Runtime Fabric Release Notes](../../release-notes/runtime-fabric/runtime-fabric-release-notes-3.x.x).

If a newer operator version doesn’t appear in OperatorHub, run these commands in your terminal to
check whether your cluster’s Kubernetes version meets the minimum for that operator:

1.  Check the currently installed operator version:

    ```copy
    oc get csv -n <rtf_namespace>
    ```

2.  Check the Kubernetes version of your cluster:

    ```copy
    oc version
    ```

If the Kubernetes version is below the minimum for the operator version you want to install, upgrade
your OpenShift cluster before installing the operator.

## Create a Runtime Fabric using Runtime Manager

To install Runtime Fabric on Red Hat OpenShift, first create a Runtime Fabric using Runtime Manager.
This is required to obtain the activation data which is needed during installation.

1.  From Anypoint Platform, select Runtime Manager.

2.  Click **Runtime Fabrics**.

3.  Click **Create Runtime Fabric**.

4.  Enter the name of the new Runtime Fabric, then select the Red Hat OpenShift option.

5.  Review the Support responsibility disclaimer, then if you agree click **Accept**.

6.  Click **Operator**.

7.  Copy the activation data.

When creating the Runtime Fabric, the business unit you choose is set as the owner business unit.
This business unit is referenced in usage reports for reporting allocated cluster capacity. Ensure
that you select the correct business unit during installation.

## Create A Namespace for Runtime Fabric

In your Kubernetes cluster, create a namespace for installing Runtime Fabric. This namespace is
where you install Runtime Fabric components.

To create the namespace, run:

```copy
oc create ns <rtf-namespace>
```

## Create A Docker Pull Secret

After you create the namespace, create a pull secret so you can retrieve the Docker images needed to
install and run Runtime Fabric.

The registry URL depends on your control plane. Refer to the
[required parameters](#required-parameters) section for the `rtfRegistry` value for your region. If
you’re using a local registry, specify those values here.

To create the pull secret, run:

```copy
oc create secret docker-registry <pull_secret> --namespace rtf --docker-server=<docker_registry_url> --docker-username=<docker_registry_username> --docker-password=<docker_ registry_password>
```

## (Optional) Configure Authorized Namespaces

You can optionally configure [authorized namespaces](authorized-namespaces), which enable you to
deploy Runtime Fabric alongside other services in a Kubernetes cluster.

### Before You Begin

Before configuring authorized namespaces, note these requirements:

- You must create the `authorized-namespaces` ConfigMap file _before_ installing Runtime Fabric.
  Additionally, you must name the ConfigMap, `authorized-namespaces`.

- The `rtf:resource-metrics-collector` ClusterRole has cluster-wide permissions to `get` and `list`
  nodes, pods, and namespaces and has `watch` permissions for nodes. The role ClusterRole is defined
  as follows:

  apiVersion: rbac.authorization.k8s.io/v1 kind: ClusterRole metadata: name:
  rtf:resource-metrics-collector labels: {{- include "labels.standard" . | nindent 4 }} rules:
  - apiGroups: \[""\] resources: \["nodes", "pods", "namespaces"\] verbs: \["list", "get"\]
  - apiGroups: \[""\] resources: \["nodes"\] verbs: \["watch"\]
  1.  In your cluster, create an additional namespace for application deployments, and add the
      necessary labels to the namespace. To do so, create a YAML file with this content:

      ```copy
      apiVersion: v1
      kind: Namespace
      metadata:
        name: <app_namespace>
        labels:
          rtf.mulesoft.com/agentNamespace: <rtf_namespace>
          rtf.mulesoft.com/envId: <environment_id>
          rtf.mulesoft.com/org: <org_id>
          rtf.mulesoft.com/role: workers
      ```

  2.  Apply the file you just created:

      ```copy
      oc apply -f <filename>.yaml
      ```

  3.  Repeat steps 1 and 2 to add as many namespaces as you need.

  4.  Create the RoleBinding for the Runtime Fabric agent ClusterRole that includes the Runtime
      Fabric agent ServiceAccount. To do so, apply this configuration in your additional namespace:

      ```copy
      kind: RoleBinding
      apiVersion: rbac.authorization.k8s.io/v1
      metadata:
        name: <name>
        namespace: <app_namespace>
      subjects:
        - kind: ServiceAccount
          name: rtf-agent
          namespace: <rtf_namespace>
      # If using persistence gateway uncomment and provide the following. Ref: https://docs.mulesoft.com/runtime-fabric/latest/persistence-gateway#persistence-gateway-with-authorized-namespaces
      # subjects:
      #  - kind: ServiceAccount
      #    name: rtf-persistence-gateway
      #    namespace: <rtf_namespace>
      roleRef:
        kind: ClusterRole
        name: rtf:agent-<rtf_namespace>
        apiGroup: rbac.authorization.k8s.io
      ```

  5.  Apply this RoleBinding template to the rtf namespace and any additional namespaces:

      ```copy
      apiVersion: rbac.authorization.k8s.io/v1
      kind: RoleBinding
      metadata:
        name: rtf
        namespace: <rtf_namespace>
      roleRef:
        apiGroup: rbac.authorization.k8s.io
        kind: ClusterRole
        name: system:openshift:scc:anyuid
      subjects:
        - kind: ServiceAccount
          name: rtf-agent
          namespace: <rtf_namespace>
        - kind: ServiceAccount
          name: mule-clusterip-service
          namespace: <rtf_namespace>
        - kind: ServiceAccount
          name: resource-cache
          namespace: <rtf_namespace>
        - kind: ServiceAccount
          name: rtf-persistence-gateway
          namespace: <rtf_namespace>
        - kind: ServiceAccount
          name: cluster-status
          namespace: <rtf_namespace>
        - kind: ServiceAccount
          name: am-log-forwarder
          namespace: <rtf_namespace>
        - kind: ServiceAccount
          name: rtf-certificate-renewal
          namespace: <rtf_namespace>
      ```

> [!NOTE] Starting with Runtime Fabric agent version 3.0.0, the `am-log-forwarder` service account
> is no longer required as log forwarding occurs exclusively through application sidecar containers.
> You can omit this service account for new installations of version 3.0.0 or later. For more
> information, refer to
> [Migrate Log Forwarding Before Upgrading Runtime Fabric](migrate-log-forwarding).

To use clustered apps in authorized namespaces mode, this RoleBinding must be created:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: rtf-mule-clusterip-service
  namespace: <app_namespace>
subjects:
  - kind: ServiceAccount
    name: mule-clusterip-service
    namespace: <rtf_namespace>
roleRef:
  kind: ClusterRole
  name: rtf:mule-clusterip-service-<rtf-namespace>
  apiGroup: rbac.authorization.k8s.io
```

For `<additional-namespace>`, use the same template as well:

```copy
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: rtf
  namespace: <app_namespace>
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: system:openshift:scc:anyuid
subjects:
  - kind: ServiceAccount
    name: rtf-agent
    namespace: <rtf_namespace>
  - kind: ServiceAccount
    name: mule-clusterip-service
    namespace: <rtf_namespace>
  - kind: ServiceAccount
    name: resource-cache
    namespace: <rtf_namespace>
  - kind: ServiceAccount
    name: rtf-persistence-gateway
    namespace: <rtf_namespace>
  - kind: ServiceAccount
    name: cluster-status
    namespace: <rtf_namespace>
  - kind: ServiceAccount
    name: am-log-forwarder
    namespace: <rtf_namespace>
  - kind: ServiceAccount
    name: rtf-certificate-renewal
    namespace: <rtf_namespace>
```

6.  Create the `rtf-cluster-version-reader` ClusterRole and ClusterRoleBinding to allow the Runtime
    Fabric agent to access OpenShift cluster version information. This is required when using
    authorized namespaces on OpenShift. Apply this configuration:

    ```yaml
    apiVersion: rbac.authorization.k8s.io/v1
    kind: ClusterRole
    metadata:
      name: rtf-cluster-version-reader
    rules:
      - apiGroups:
          - config.openshift.io
        resources:
          - clusterversions
        verbs:
          - get
          - list
    ```

    ```yaml
    apiVersion: rbac.authorization.k8s.io/v1
    kind: ClusterRoleBinding
    metadata:
      name: rtf-cluster-version-reader
    roleRef:
      apiGroup: rbac.authorization.k8s.io
      kind: ClusterRole
      name: rtf-cluster-version-reader
    subjects:
      - kind: ServiceAccount
        name: rtf-agent
        namespace: <rtf_namespace>
    ```

7.  In your cluster, create a ConfigMap file named `authorized-namespaces` and list any additional
    namespaces. Note that the additional namespace mapping keys must be unique since they use the
    standard K8s resource (ConfigMap). There is no specific requirements on the format of the key
    name provided they are unique.

    ```copy
    apiVersion: v1
    kind: ConfigMap
    metadata:
      name: authorized-namespaces
      namespace: <rtf_namespace>
    data:
      APPLICATION_NAMESPACE_1: "<app_namespace_1>"
      APPLICATION_NAMESPACE_2: "<app_namespace_2>
    ```

8.  If, after fully installing Runtime Fabric, you later add or delete any namespaces from the
    ConfigMap, you must restart the Runtime Fabric agent pod. To do so, run this command:

    ```copy
    oc -nrtf delete po -l app=agent
    ```

    After you delete the pod, Kubernetes starts a new one.

### Install the Red Hat OpenShift Runtime Fabric Operator

You install the Runtime Fabric operator (`rtf-agent-operator`) from the OperatorHub.

1.  In the Red Hat OpenShift console, navigate to **Operators** > **OperatorHub**.

2.  In the OperatorHub search field, search for the Runtime Fabric operator.

3.  In the rtf-agent-operator dialog, click **Install**.

> [!NOTE] Installing the Runtime Fabric operator requires manual approval and may take several
> minutes to complete.

After you install the Runtime Fabric operator, restrict the namespaces that it manages with
`WATCH_NAMESPACE`, a ValidatingAdmissionPolicy, or both. See
[Restrict the Namespaces the Runtime Fabric Operator Manages](#restrict-operator-namespaces).

## Restrict the Namespaces the Runtime Fabric Operator Manages

Cluster administrators restrict the namespaces that the Runtime Fabric operator manages on Red Hat
OpenShift. By default, you install the operator in the `openshift-operators` namespace. The operator
manages Runtime Fabric instances in every namespace in the cluster. Restrict the operator to the
namespaces where you install Runtime Fabric.

Configure one or both settings.

- Set [`WATCH_NAMESPACE`](#watch-namespace) to limit the namespaces that the operator watches.

- Create a [ValidatingAdmissionPolicy](#admission-policy) to allow new Runtime Fabric instances only
  in approved namespaces. The policy requires OpenShift 4.17 or later.

Only grant the `admin` or `edit` access to cluster administrators on the operator namespace
(`openshift-operators`) and on the Runtime Fabric namespaces.

### Set WATCH\_NAMESPACE on the Operator Subscription

Set `WATCH_NAMESPACE` on the Runtime Fabric operator Subscription. The operator watches Runtime
Fabric instances only in the namespaces that you list. Cluster administrators set `WATCH_NAMESPACE`
after they install the operator in `openshift-operators`. Every published version of the operator
supports `WATCH_NAMESPACE`. The value remains in place when you upgrade the operator.

1.  Find the Subscription name. This `oc` command prints the Runtime Fabric operator Subscription in
    the `openshift-operators` namespace. Use the printed name in the next command:

    ```copy
    oc get subscriptions -n openshift-operators | grep runtime-fabric-operator
    ```

2.  Set `WATCH_NAMESPACE` to your Runtime Fabric namespaces. Separate the namespaces with commas,
    without spaces. The `oc patch` command writes the value to `spec.config.env` on the
    Subscription:

    ```copy
    oc patch subscription <subscription_name> -n openshift-operators --type=merge -p '{"spec":{"config":{"env":[{"name":"WATCH_NAMESPACE","value":"<rtf_namespace_1>,<rtf_namespace_2>"}]}}}'
    ```

    The operator pod restarts in about 1 minute. Mule applications keep running.

3.  Confirm that the Subscription shows the `WATCH_NAMESPACE` value. This `oc get` command prints
    `spec.config.env`:

    ```copy
    oc get subscription <subscription_name> -n openshift-operators -o jsonpath='{.spec.config.env}'
    ```

> [!NOTE] `WATCH_NAMESPACE` has these limits:
>
> - If the Subscription has other environment variables, edit the Subscription YAML instead and add
>   `WATCH_NAMESPACE` to the list. The `oc patch` command replaces the variables in
>   `spec.config.env`.
>
> - If you create a Runtime Fabric instance in another namespace, add that namespace to
>   `WATCH_NAMESPACE` first. The operator installs the instance only after you add the namespace.
>
> - If you remove a namespace from the list, the operator stops managing the Runtime Fabric instance
>   in that namespace. The instance stays installed.
>
> - If you uninstall and reinstall the operator, set `WATCH_NAMESPACE` again.

### Allow Runtime Fabric Instances with a ValidatingAdmissionPolicy

Create a ValidatingAdmissionPolicy that allows new Runtime Fabric instances only in approved
namespaces. Cluster administrators create the policy after they install the Runtime Fabric operator.
The policy requires OpenShift 4.17 or later.

1.  Create a YAML file for the ValidatingAdmissionPolicy and the ValidatingAdmissionPolicyBinding.
    The policy denies a `CREATE` request for a `runtimefabrics` resource when the namespace isn’t in
    `expression`. Replace the namespace placeholders in `expression` with your Runtime Fabric
    namespaces:

    ```yaml
    apiVersion: admissionregistration.k8s.io/v1
    kind: ValidatingAdmissionPolicy
    metadata:
      name: rtf-runtimefabric-namespaces
    spec:
      failurePolicy: Fail
      matchConstraints:
        resourceRules:
          - apiGroups: ["rtf.operators.mulesoft.com"]
            apiVersions: ["*"]
            resources: ["runtimefabrics"]
            operations: ["CREATE"]
      validations:
        - expression: "request.namespace in ['<rtf_namespace_1>', '<rtf_namespace_2>']"
          message: "RuntimeFabric is only allowed in admin-approved namespaces"
    ---
    apiVersion: admissionregistration.k8s.io/v1
    kind: ValidatingAdmissionPolicyBinding
    metadata:
      name: rtf-runtimefabric-namespaces
    spec:
      policyName: rtf-runtimefabric-namespaces
      validationActions: ["Deny"]
    ```

2.  Apply the policy file. The command creates the ValidatingAdmissionPolicy and the
    ValidatingAdmissionPolicyBinding:

    ```copy
    oc apply -f <filename>.yaml
    ```

> [!IMPORTANT] Match the `CREATE` operation only. If the policy also matches `UPDATE`, the operator
> can’t remove its finalizer from existing Runtime Fabric instances in other namespaces. You can’t
> delete those instances.

To add a Runtime Fabric instance in another namespace, add that namespace to `expression` before you
create the instance.

The ValidatingAdmissionPolicy rejects only new instances. The Runtime Fabric operator continues to
manage instances in other namespaces unless you also set [`WATCH_NAMESPACE`](#watch-namespace).

## Configure the Runtime Fabric Operator

To configure the Runtime Fabric operator, you supply the necessary values when prompted.

1.  In the Red Hat OpenShift console, navigate to **Operators** > **Installed Operators**.

2.  In the console, switch the value of **Project** to the namespace you created for installing
    Runtime Fabric.

3.  In the console, click **Create Instance**, and select **Configure via form view**.

    > [!WARNING] Don’t change the name of the instance. Doing so can create installation errors.

4.  Add any required parameters. Refer to the Installation Parameters Reference for guidance.

    If you’re using authorized namespaces, set `authorizedNamespaces` to `true`.

5.  Click **Create**.

## Installation Parameters Reference

This is an example YAML view of the installation parameters.

```yaml
activationData: <activation_data>
proxy:
  http_proxy:
  http_no_proxy:
  monitoring_proxy:
custom_log4j_enabled: true
muleLicense: <mule_license_key>
global:
  authorizedNamespaces: false
  image:
    rtfRegistry: <rtf-runtime-registry.kprod.msap.io or local registry value>
    pullSecretName: rtf-pull-secret
  containerLogPaths:
    - /var/lib/docker/containers
    - /var/log/containers
    - /var/log/pods
```

### Required Parameters

The values for these required parameters are set when you create the Runtime Fabric in Runtime
Manager. If you’re not using a local registry, use the default values for the registry URL and pull
secret.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Key</th><th>Value</th><th>Example</th></tr></thead><tbody><tr><td><p><code>activationData</code></p></td><td><p>Activation data</p></td><td><p>YW55cG9pbnQubXVsZXNvZnQuY29tOjBmODdmYzYzLTM3MWUtNDU2Yy1iODg5LTU5NTkyNjYyZjUxZQ==</p></td></tr><tr><td><p><code>rtfRegistry</code></p></td><td><p>Registry URL</p></td><td><div><div><ul><li><p>US: <code>rtf-runtime-registry.kprod.msap.io</code></p></li><li><p>EU: <code>rtf-runtime-registry.kprod-eu.msap.io</code></p></li><li><p>Canada: <code>rtf-runtime-registry-mulesoft-cp.sfdc-58ktaz.svc.sfdcfc.net</code></p></li><li><p>Japan: <code>rtf-runtime-registry-mulesoft-cp.sfdc-mchho0.svc.sfdcfc.net</code></p></li></ul></div></div></td></tr><tr><td><p><code>pullSecretName</code></p></td><td><p>Registry secret</p></td><td><p><code>&lt;pull_secret&gt;</code></p></td></tr><tr><td><p><code>muleLicense</code></p></td><td><p>Mule license for applications</p></td><td><p><code>&lt;mule_license_key&gt;</code>. Must be Base64 encoded.</p></td></tr></tbody></table>

### Optional Parameters

Set these optional parameters as needed.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Key</th><th>Value</th><th>Example</th></tr></thead><tbody><tr><td><p><code>customLog4jEnabled</code></p></td><td><p>Enables or disables custom Log4j configurations</p></td><td><p><code>customLog4jEnabled: true</code>, default is <code>false</code></p></td></tr><tr><td><p><code>authorizedNamespaces</code></p></td><td><p>Enables or disables additional namespaces</p></td><td><p><code>authorizedNamespaces: true</code>, default is false =======</p></td></tr><tr><td><p><code>authorizedNamespaces</code></p></td><td><p>Enable authorized namespaces</p></td><td><p><code>authorizedNamespaces:true</code></p></td></tr><tr><td><div><div><ul><li><p><code>proxy.http_proxy</code></p></li><li><p><code>proxy.http_no_proxy</code></p></li></ul></div></div></td><td><p>Proxy and no_proxy values</p></td><td><div><div><ul><li><p><code><a href="http://&lt;user&gt;:&lt;pass&gt;@&lt;10.0.0.1&gt;:&lt;8080&gt;">http://&lt;user&gt;:&lt;pass&gt;@&lt;10.0.0.1&gt;:&lt;8080&gt;</a>;</code></p></li><li><p><code>&lt;1.1.1.1:8888,2.2.2.2:9999&gt;</code></p></li></ul></div></div></td></tr><tr><td><p><code>proxy.monitoring_proxy</code></p></td><td><p>Anypoint Monitoring proxy values</p></td><td><p><code>socks5://&lt;user&gt;:&lt;pass&gt;@&lt;10.0.0.2&gt;:&lt;8080&gt;</code></p></td></tr><tr><td><p><code>global.containerLogPaths</code></p></td><td><p>The Filebeat read path</p></td><td><div><div><ul><li><p><code>/var/lib/docker/</code></p></li><li><p><code>/var/log/containers</code></p></li><li><p><code>/var/log/pods</code></p></li></ul></div></div></td></tr></tbody></table>

## Insert the Mule License Key

If you didn’t add the Mule license key during install, you can add it using the `rtfctl` command
line utility or Helm.

Before you install the license key, encode it to Base64 format.

### Encode the License Key

- On MacOS, run this command:

  ```copy
  base64 -b 0 -i <license-file>
  ```

- On Unix, run this command:

  ```copy
  base64 -w0 <license-file>
  ```

- On Windows, choose one of these options:

  - Use a WSL or Cygwin shell that includes the base64 tool and use the above Unix command.

  - Use the base64.exe program included with Windows git (C:\\Program Files\\Git\\usr\\bin).

  - Use this PowerShell command:

    ```copy
    $BASE64_ENCODED_LICENSE=[convert]::ToBase64String((Get-Content -path "license.lic" -Encoding byte))
    ```

### Apply the License Key from the OpenShift Console

To apply the license key from the OpenShift console, follow these steps:

1.  Navigate to the Runtime Fabric operator.

2.  Select the namespace in which the Runtime Fabric instance is installed.

3.  Click on the **Runtime Fabric** tab.

4.  Click on the **runtime-fabric** instance link.

    ![Runtime Fabric operator with runtime-fabric instance selected](_images/rtf-license-operator-1.png)

5.  Update the Runtime Fabric instance CR .yaml file by adding the `muleLicense`.

    ![Runtime Fabric instance with mulelicense](_images/rtf-license-operator-2.png)

### Apply the License Key Using Helm

To apply the license using Helm, run this command:

```copy
helm upgrade runtime-fabric rtf/rtf-agent --set muleLicense=$BASE64_ENCODED_LICENSE -n rtf --reuse-values
```

## Configure the Ingress Resource Template

If your ingress controller requires custom annotations and ingress class definition, follow the
instructions in [Defining a Custom Ingress Configuration](custom-ingress-configuration).

> [!NOTE] For GKE customers, the ingress controller included with GKE will provision a separate HTTP
> load balancer per application by default.

## Validate Your Runtime Fabric

After completing the installation, your Runtime Fabric should be activated within your Anypoint
organization. To validate your installation, go to Anypoint Runtime Manager and confirm that the
status of the Runtime Fabric is `Active`.

Before deploying an application to your Runtime Fabric:

1.  Associate the Runtime Fabric with at least one Anypoint environment.

2.  Review and update the Inbound Traffic settings based upon your Kubernetes environment.

3.  Deploy an application to verify that Runtime Fabric is installed and configured correctly.

## Clusters That Enforce a Restricted Security Context Constraint

Runtime Fabric pods run under the `anyuid` security context constraint (SCC). Some hardened
clusters, such as OpenShift Platform Plus environments, enforce a more restrictive SCC, such as
`nonroot-v2`. On these clusters, OpenShift rejects Runtime Fabric pods when it creates them. The
pods never start, so the application logs show no errors.

To check whether OpenShift rejected pods because of the SCC, run this command in your terminal:

```copy
oc get events -n <namespace> --sort-by='.lastTimestamp'
```

Look for `FailedCreate` events with the message
`unable to validate against any security context constraint`.

To run Runtime Fabric on these clusters, request a security exception that allows the `anyuid` SCC.
Limit the exception to:

- The Runtime Fabric service accounts listed in the `rtf` RoleBinding in
  [Configure Authorized Namespaces](#configure-authorized-namespaces)

- The Runtime Fabric namespace and the application namespaces

Don’t request a cluster-wide grant.

## Prepare for Deploying Mule Apps to Red Hat OpenShift

Before you deploy any Mule applications to your Red Hat OpenShift cluster, ensure that you’ve
installed your Mule license key and then, perform these steps.

Also, before attempting to deploy an Mule applications, ensure that you’ve installed your Mule
license key.

1.  Create a namespace for your Mule app deployments. See
    [Creating Application Namespaces for Application Deployments.](create-custom-namespace)

2.  From Runtime Manager, deploy a Mule app using your namespace. See
    [Deploy Mule Applications to Runtime Fabric](deploy-to-runtime-fabric) for instructions.

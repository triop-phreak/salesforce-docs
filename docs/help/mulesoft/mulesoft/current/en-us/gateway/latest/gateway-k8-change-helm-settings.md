---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c07b122a54cdeb331f237536fbea56badf24bf66da43563a86ef8c83233fb5e
title: Update Pod Settings for an Omni Gateway Deployment Through a Helm Chart
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/gateway-k8-change-helm-settings.md
canonical_url: https://docs.mulesoft.com/gateway/latest/gateway-k8-change-helm-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 76ffcef7625391c7900d693aff397128302c60c327733f730103d992f1c8864c
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Update Pod Settings for an Omni Gateway Deployment Through a Helm Chart

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Change requirements for a Pod that contains an Omni Gateway deployment. The example in this guide
sets the following CPU and memory requirements in the Helm chart for an Omni Gateway deployment:

- `resources.limits.cpu=1500m`

- `resources.limits.memory=2048Mi`

- `resources.requests.cpu=260m`

- `resources.requests.memory=384Mi`

Use this example as a guide to updating values in the Helm chart for your Omni Gateway deployment.

Find the default Helm chart settings for Omni Gateway through one of the following methods:

- Open the **flex-gateway** page in
  [ArtifactHUB](https://artifacthub.io/packages/helm/flex-gateway/flex-gateway)

- Run `helm show values <repository-name>/<chart-name>` from a terminal window, for example,
  `helm show values flex-gateway/flex-gateway`.

For details about CPU and memory resource settings, see the
[Kubernetes documentation](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/).

## Before You Begin

Register and deploy Omni Gateway to a Kubernetes cluster. For guidance, see
[Setting Up Self-Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-set-up) or
[Getting Started with Self-Managed Omni Gateway in a Kubernetes Cluster](https://docs.mulesoft.com/gateway/latest/gateway-k8-getting-started).

## Check the Current Settings of Your Helm Chart

Before updating settings for a Pod that contains an Omni Gateway deployment, check the Pod’s
settings for the current deployment.

1.  Ensure that your Helm repository is up and available by running the following command from a
    terminal window:

    ```helm
    helm repo up
    ```

2.  Find the `REVISION` number of the latest deployment.

    The following example requests the history of the `ingress` release in the `gateway` namespace:

    ```helm
    helm history ingress -n gateway
    ```

    The command returns a result similar to this one:

    REVISION UPDATED STATUS CHART APP VERSION DESCRIPTION 1 Mon Mar 27 09:36:20 2023 superseded
    flex-gateway-1.4.2 1.4.2 Upgrade complete 2 Mon Mar 27 11:40:56 2023 deployed flex-gateway-1.4.2
    1.4.2 Upgrade complete

3.  Check for `USER-SUPPLIED VALUES` settings for `resources` in the currently deployed revision:

    Command Syntax:

    helm get values --revision=<version-number> <release-name> -n <namespace>

    Example:

    ```helm
    helm get values --revision=2 ingress -n gateway
    ```

    The following example shows the `resources` settings for the Pod’s CPU and memory below the
    Pod’s `registration` data:

    USER-SUPPLIED VALUES: registration: ... resources: limits: cpu: 1000m memory: 2024Mi requests:
    cpu: 250m memory: 256Mi

    This example displays settings from `REVISION` number `2`. The output displays only revised
    settings. If your chart has never revised the default Helm chart values, _no_ revisions appear
    in the output.

4.  Use one of the following procedures to change settings in the Helm chart for your Omni Gateway
    deployment:

    - [Modify Settings for Your Helm Chart](#use-helm-set-option) uses `--set` options in a
      `helm upgrade` command. The command allows multiple `--set` options.

    - [Provide a File with Modified Settings for Your Helm Chart](#use-helm-f-option) passes a
      configuration file with multiple settings though the `-f` option to `helm upgrade`. The
      command allows multiple `-f` options.

## Modify Settings for Your Helm Chart

After following the steps in
[Check the Current Settings of Your Helm Chart](#update-cpu-memory-example), use the `--set` option
to pass new values individually to the Helm chart for your Omni Gateway deployment. Alternatively,
follow the procedure in
[Provide a File with Modified Settings for Your Helm Chart](#use-helm-f-option).

1.  Change the `cpu` and `memory` values by using the `helm upgrade` command.

    Syntax:

    helm -n <namespace> upgrade <release-name> \\ --wait \\ --reuse-values \\
    <repository-name>/<chart-name> \\ --set <key-to-update>=<new-value> --set
    <next-key-to-update>=<new-value> ...

    Example:

    ```helm
    helm -n gateway upgrade ingress \
    --wait \
    --reuse-values \
    flex-gateway/flex-gateway \
    --set resources.limits.cpu=1500m \
    --set resources.limits.memory=2048Mi \
    --set resources.requests.cpu=260m \
    --set resources.requests.memory=384Mi
    ```

    When successful, the command returns output similar to this:

    Release "ingress" has been upgraded. Happy Helming! NAME: ingress LAST DEPLOYED: Mon Mar 27
    11:58:36 2023 NAMESPACE: gateway STATUS: deployed REVISION: 3 TEST SUITE: None

2.  Using the new `REVISION` value, check the `resources` settings, for example:

    ```helm
    helm get values --revision=3 ingress -n gateway
    ```

    The output displays the new `resources` settings for the Pod:

    USER-SUPPLIED VALUES: registration: ... resources: limits: cpu: 1500m memory: 2048Mi requests:
    cpu: 260m memory: 384Mi

## Provide a File with Modified Settings for Your Helm Chart

After following the steps in
[Check the Current Settings of Your Helm Chart](#update-cpu-memory-example), use the `-f` option
with `helm upgrade` to identify the file that contains new Helm chart settings for your Omni Gateway
deployment. Alternatively, follow the procedure in
[Modify Settings for Your Helm Chart](#use-helm-set-option).

1.  Create a configuration file that contains your new settings.

    For example, create a YAML file named `my-config-file.yaml` that contains the new `cpu` and
    `memory` values:

    ```yaml
    resources:
      limits:
        cpu: 1500m
        memory: 2048Mi
      requests:
        cpu: 260m
        memory: 384Mi
    ```

2.  Pass the new values from your configuration file to your Helm chart, for example:

    Syntax:

    helm -n <namespace> upgrade <release-name> \\ --wait \\ --reuse-values \\
    <repository-name>/<chart-name> \\ -f <your-settings-config-file>

    Example:

    ```helm
    helm -n gateway upgrade ingress \
    --wait \
    --reuse-values \
    flex-gateway/flex-gateway \
    -f my-config-file.yaml
    ```

    When successful, the command returns output similar to this:

    Release "ingress" has been upgraded. Happy Helming! NAME: ingress LAST DEPLOYED: Mon Mar 27
    16:38:07 2023 NAMESPACE: gateway STATUS: deployed REVISION: 4 TEST SUITE: None

3.  Using your Helm repository and chart names, verify the update to your chart, for example:

    ```helm
    helm get values --revision=4 ingress -n gateway
    ```

    The output displays the new `resources` settings for the Pod:

    USER-SUPPLIED VALUES: registration: ... resources: limits: cpu: 1500m memory: 2048Mi requests:
    cpu: 260m memory: 384Mi

## Limit Kubernetes Service Discovery

By default, Omni Gateway watches Kubernetes services in every namespace in the cluster. Omni Gateway
keeps configuration for every service that it discovers, so in clusters with many services, idle
memory usage increases even when no API instance references those services.

To reduce the number of services that Omni Gateway discovers, use one or both of the Helm settings
in this table.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Values</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>gateway.scope</code></p></div></div></td><td><div><div><p><code>Cluster</code> (default), <code>Namespace</code></p></div></div></td><td><div><div><p><code>Cluster</code> watches services in every namespace. <code>Namespace</code> watches services only in the namespace where Omni Gateway is installed.</p></div></div></td></tr><tr><td><div><div><p><code>gateway.dataSources.kubernetes.selector</code></p></div></div></td><td><div><div><p>A Kubernetes label selector, such as <code>app=orders</code></p></div></div></td><td><div><div><p>Watches only services whose labels match the selector.</p></div></div></td></tr></tbody></table>

For example, this command limits discovery to the installation namespace and to services labeled
`app=orders`:

```helm
helm -n <namespace> upgrade <release-name> \
--wait \
--reuse-values \
flex-gateway/flex-gateway \
--set gateway.scope=Namespace \
--set gateway.dataSources.kubernetes.selector=app=orders
```

Upstream services that your API instances reference must be in scope and match the selector.
Otherwise, Omni Gateway can’t route to them.

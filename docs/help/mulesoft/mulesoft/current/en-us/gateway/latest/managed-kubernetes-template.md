---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 011218e0edcd3a0e14e880ef5c2408bee93bf86bdfaeecf764711a463b1367af
title: Customize Kubernetes Resources for Managed Omni Gateway on Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/managed-kubernetes-template.md
canonical_url: https://docs.mulesoft.com/gateway/latest/managed-kubernetes-template
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6295162c8d6bc54b8be682c5f3e61a966d334a19ed7c0568210fb4896288c5ed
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

# Customize Kubernetes Resources for Managed Omni Gateway on Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For Managed Omni Gateway on Runtime Fabric, you can add custom labels to the gateway’s Kubernetes
resources and control which nodes run the gateway pods. Define these customizations in a Runtime
Fabric `KubernetesTemplate` custom resource (`kubernetestemplates.rtf.mulesoft.com`).

Name the `KubernetesTemplate` resource `managed-flex-gateway`. You can define the template in either
of these namespaces:

- Gateway namespace  
  The template applies to all Managed Omni Gateways deployed to the namespace.

- Runtime Fabric agent namespace (usually `rtf`)  
  The template applies to all Managed Omni Gateways that the Runtime Fabric agent manages.

To customize Mule app resources instead, see
[Customizing Mule App Kubernetes Resources](https://docs.mulesoft.com/runtime-fabric/latest/customize-kubernetes-crd).

## Supported Customizations

Managed Omni Gateway uses only these fields of the `KubernetesTemplate` resource:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Field</th><th>Description</th><th>Minimum Omni Gateway Version</th></tr></thead><tbody><tr><td><div><div><p><code>spec.deployment.metadata.labels</code></p></div></div></td><td><div><div><p>Custom labels. Omni Gateway applies these labels to the gateway deployment, its pods, its service, its registration secret, its <code>Configuration</code> resource, and its horizontal pod autoscaler (HPA).</p></div><div><p>Omni Gateway ignores the <code>app</code> and <code>version</code> labels because it sets them itself. Don’t set labels that Runtime Fabric manages, such as <code>type</code> and labels with the <code>rtf.mulesoft.com/</code> prefix.</p></div></div></td><td><div><div><p>1.15.0</p></div></div></td></tr><tr><td><div><div><p><code>spec.pod.nodeSelector</code></p></div></div></td><td><div><div><p><a href="https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/" target="_blank" rel="noopener">Node selector</a> for the gateway pods.</p></div></div></td><td><div><div><p>1.14.0</p></div></div></td></tr><tr><td><div><div><p><code>spec.pod.tolerations</code></p></div></div></td><td><div><div><p><a href="https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/" target="_blank" rel="noopener">Tolerations</a> for the gateway pods.</p></div></div></td><td><div><div><p>1.14.0</p></div></div></td></tr><tr><td><div><div><p><code>spec.pod.affinity</code></p></div></div></td><td><div><div><p><a href="https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#affinity-and-anti-affinity" target="_blank" rel="noopener">Affinity rules</a> for the gateway pods.</p></div></div></td><td><div><div><p>1.14.0</p></div></div></td></tr></tbody></table>

A node selector, tolerations, or affinity rules that you define in the template replace the
corresponding Helm chart setting of the gateway. Omni Gateway doesn’t merge the two.

Omni Gateway ignores other `KubernetesTemplate` fields, such as annotations, pod and service labels,
and security context settings.

## Before You Begin

Make sure that you have:

- A Managed Omni Gateway deployed to Runtime Fabric. See
  [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-managed-set-up).

- Permission to create `KubernetesTemplate` resources in the Runtime Fabric cluster.

## Create a KubernetesTemplate

1.  Create a YAML file with your `KubernetesTemplate` configuration, for example:

    ```yaml
    apiVersion: rtf.mulesoft.com/v1
    kind: KubernetesTemplate
    metadata:
      name: managed-flex-gateway
      namespace: rtf
    spec:
      deployment:
        metadata:
          labels:
            team: payments
            cost-center: "1234"
      pod:
        nodeSelector:
          node-role: gateway
        tolerations:
          - key: dedicated
            operator: Equal
            value: gateway
            effect: NoSchedule
    ```

2.  Apply the resource:

    - Kubernetes

    - OpenShift

    ```ssh
    kubectl apply -f <template-file>.yaml
    ```

    ```ssh
    oc apply -f <template-file>.yaml
    ```

3.  Redeploy the gateway in Runtime Manager to apply the template.

    Omni Gateway applies the template, and any later changes to it, only when the gateway is
    deployed or redeployed.

4.  Verify that the gateway deployment and pods have your labels:

    - Kubernetes

    - OpenShift

    ```ssh
    kubectl get deployments,pods -n <omni-gateway-namespace> --show-labels
    ```

    ```ssh
    oc get deployments,pods -n <omni-gateway-namespace> --show-labels
    ```

## See Also

- [Customizing Mule App Kubernetes Resources](https://docs.mulesoft.com/runtime-fabric/latest/customize-kubernetes-crd)

- [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-managed-set-up)

- [Configure a Forward Proxy for Managed Omni Gateway on Runtime Fabric](https://docs.mulesoft.com/gateway/latest/managed-forward-proxy)

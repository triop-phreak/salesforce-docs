---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Managing Kubernetes Deployments

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

- [Update Pod Settings for an Omni Gateway Deployment Through a Helm Chart](gateway-k8-change-helm-settings) -
  Change requirements for a Pod that contains Omni Gateway.

- [Autoscale and Add Omni Gateway Replicas to a Namespace](gateway-k8-high-availability) - Set a
  fixed replica count or autoscale to provide additional replicas.

- [Configure Node Selection for Omni Gateway Deployments on Kubernetes (Node Affinity)](gateway-k8-node-affinity-config) -
  Host Omni Gateway on a specialized node that meets specific requirements.

- [Provide a Domain Name for an Application on Your Kubernetes Cluster](gateway-k8-external-dns) -
  Use ExternalDNS to expose an application or service on your Kubernetes cluster through a domain
  name.

- [Configure Omni Gateway as an Ingress Controller in Local Mode](gateway-k8-ingress-class) -
  Configure Omni Gateway as an `IngressClass` to manage `Ingress` resources.

- [Integrating Omni Gateway with Istio Service Mesh](gateway-istio) - Integrate Omni Gateway into
  your Istio Service Mesh to leverage Omni Gateway policies, logging, and metrics from the Anypoint
  Platform control plane.

## See Also

- [Upgrade in a Kubernetes Cluster](gateway-upgrade#kubernetes)

- [Uninstall from a Kubernetes Cluster](gateway-uninstall#kubernetes)

- [Getting Started with Self-Managed Omni Gateway in a Kubernetes Cluster](gateway-k8-getting-started)

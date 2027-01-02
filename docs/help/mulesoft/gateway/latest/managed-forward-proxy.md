---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Configure a Forward Proxy for Managed Omni Gateway on Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Managed Omni Gateway on Runtime Fabric inherits the forward proxy settings of Runtime Fabric. If
your Runtime Fabric cluster reaches the internet through a forward proxy, Managed Omni Gateway uses
the same proxy automatically. You don’t need to configure a forward proxy for each gateway.

To configure the proxy for Runtime Fabric, see
[Configuring Proxies on Runtime Fabric](../../runtime-fabric/latest/manage-proxy-self).

## Forward Proxy Connections

Only HTTP connections route through the forward proxy.

The following connections route through the forward proxy:

- Connections to Anypoint Platform

- Outbound policy connections

- Connections to upstream services

- HTTP (Fluent Bit) log connections

Using the `noProxy` parameter, you can configure HTTP and HTTPS connections to connect directly
without using the forward proxy.

Configuring a forward proxy does not alter these connections:

- Connections to shared storage

- Lightweight Directory Access Protocol (LDAP) connections

- Non-HTTP log connections

## Requirements

Make sure that:

- The forward proxy allows the hosts and ports listed in
  [Requirements and Limits for Omni Gateway](review-prerequisites) for your control plane.

- The forward proxy doesn’t inspect TLS traffic (SSL passthrough) on the endpoints that use mTLS.
  These endpoints include:

  - The Anypoint Platform control plane endpoints that the Runtime Fabric agent connects to. Managed
    Omni Gateway receives its configuration through the Runtime Fabric agent.

  - The external endpoints that Managed Omni Gateway connects to over mTLS, such as Anypoint
    Monitoring.

    For the endpoints that require SSL passthrough, see
    [Requirements and Limits for Omni Gateway](review-prerequisites).

## Verify the Forward Proxy Configuration

Optionally, to confirm that the Managed Omni Gateway reaches external hosts through the forward
proxy:

1.  Find the egress gateway pod:

    - Kubernetes

    - OpenShift

    ```ssh
    kubectl get pods -n <omni-gateway-namespace>
    ```

    ```ssh
    oc get pods -n <omni-gateway-namespace>
    ```

2.  Check the connection to an external upstream:

    - Kubernetes

    - OpenShift

    ```ssh
    kubectl exec -n <omni-gateway-namespace> <omni-egress-pod> -c app -- flexctl check http https://<upstream-host>
    ```

    ```ssh
    oc exec -n <omni-gateway-namespace> <omni-egress-pod> -c app -- flexctl check http https://<upstream-host>
    ```

## See Also

- [Requirements and Limits for Omni Gateway](review-prerequisites)

- [Configuring Proxies on Runtime Fabric](../../runtime-fabric/latest/manage-proxy-self)

- [Configuring TLS Context for Managed Omni Gateway](managed-tls-config)

- [Configuring a Forward Proxy for Omni Gateway in Connected Mode](conn-forward-proxy)

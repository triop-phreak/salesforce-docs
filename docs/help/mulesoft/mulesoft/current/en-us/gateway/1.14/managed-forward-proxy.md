---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cc29d85dc6bb969ec13899c63788f6689aaab3d1b6a07640e8ce519bcf416402
title: Configure a Forward Proxy for Managed Omni Gateway on Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/managed-forward-proxy.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/managed-forward-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5e57c4b5a2b1c0036721ce724c91ce8de5202c112c97633ece9a01a411fa178
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
---

# Configure a Forward Proxy for Managed Omni Gateway on Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If your Runtime Fabric cluster reaches the internet through a forward proxy, configure the proxy for
each Managed Omni Gateway explicitly.

Managed Omni Gateway doesn’t inherit the forward proxy settings of the Kubernetes cluster or of
Runtime Fabric. You can’t configure a forward proxy for Managed Omni Gateway in Anypoint Platform.
Apply a `Configuration` resource to the gateway instead.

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

## Before You Begin

Before configuring a forward proxy for a Managed Omni Gateway, make sure that:

- You have deployed a Managed Omni Gateway to Runtime Fabric. See
  [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/1.14/gateway-managed-set-up).

- You have the gateway ID of the Managed Omni Gateway. Find the ID in Runtime Manager.

- You have the forward proxy host and port.

- The forward proxy allows the hosts and ports listed in
  [Requirements and Limits for Omni Gateway](https://docs.mulesoft.com/gateway/1.14/review-prerequisites) for your control plane.

- The forward proxy doesn’t inspect TLS traffic (SSL passthrough) on the endpoints that use mTLS.
  These endpoints include:

  - The Anypoint Platform control plane endpoints that the Runtime Fabric agent connects to. Managed
    Omni Gateway receives its configuration through the Runtime Fabric agent.

  - The external endpoints that Managed Omni Gateway connects to over mTLS, such as Anypoint
    Monitoring.

    For the endpoints that require SSL passthrough, see
    [Requirements and Limits for Omni Gateway](https://docs.mulesoft.com/gateway/1.14/review-prerequisites).

## Configure the Forward Proxy

1.  Create a YAML file with a `Configuration` resource that targets your Managed Omni Gateway:

    ```yaml
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: Configuration
    metadata:
      name: forward-proxy
      namespace: <omni-gateway-namespace>
      labels:
        rtf.mulesoft.com/target-id: <omni-gateway-id>
    spec:
      forwardProxy:
        https:
          address: http://<proxy-host>:<proxy-port>
        noProxy:
          - .cluster.local
          - .svc
          - .local
          - 127.0.0.1
          - localhost
          - 169.254.169.254
          - <api-server-host>
          - .<internal-domain>
    ```

    Replace the following values:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>&lt;omni-gateway-namespace&gt;</code></p></div></div></td><td><div><div><p>Namespace where the Managed Omni Gateway runs.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;omni-gateway-id&gt;</code></p></div></div></td><td><div><div><p>Gateway ID of the Managed Omni Gateway. The <code>rtf.mulesoft.com/target-id</code> label applies the configuration to this gateway.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;proxy-host&gt;:&lt;proxy-port&gt;</code></p></div></div></td><td><div><div><p>Host and port of the forward proxy.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;api-server-host&gt;</code></p></div></div></td><td><div><div><p>Host of the Kubernetes API server for your cluster.</p></div></div></td></tr><tr><td><div><div><p><code>.&lt;internal-domain&gt;</code></p></div></div></td><td><div><div><p>Internal or corporate domains that resolve privately.</p></div></div></td></tr></tbody></table>

    The `noProxy` list in the example bypasses the proxy for in-cluster service DNS, the loopback
    address, the cloud instance-metadata endpoint, the Kubernetes API server, and internal domains.
    Adjust the list for your environment. The `noProxy` parameter doesn’t support CIDR blocks.

    For HTTP log connections, list the full domain name instead of a domain suffix. See
    [noProxy Parameter](#noproxy-parameter).

2.  Apply the resource:

    - Kubernetes

    - OpenShift

    ```ssh
    kubectl apply -f <file-name>.yaml
    ```

    ```ssh
    oc apply -f <file-name>.yaml
    ```

## Configuring Forward Proxy Parameters

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: forward-proxy
spec:
  forwardProxy:
    https:
      address: http://proxy:8888
      basicAuth:
        username: <string>
        password: <string>
    noProxy:
      - fluentd
      - .svc.cluster.local
```

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Description</th></tr></thead><tbody><tr><td><p><code>https.address</code></p></td><td><p>required</p></td><td><p>Proxy adddress.</p></td></tr><tr><td><p><code>basicAuth</code></p></td><td><p>Optional</p></td><td><p>Supplies the authentication username and password.</p></td></tr><tr><td><p><code>basicAuth.username</code></p></td><td><p>Required when <code>basicAuth</code> configured</p></td><td><p>Authentication username</p></td></tr><tr><td><p><code>basicAuth.Password</code></p></td><td><p>Required when <code>basicAuth</code> configured</p></td><td><p>Authentication password.</p></td></tr><tr><td><p><code>noProxy</code></p></td><td><p>Optional</p></td><td><p>Array containing domain names or IP addresses to communicate to without using the forward proxy. Each IP address must be listed in the array. The <code>noProxy</code> does not support CIDR blocks.</p></td></tr></tbody></table>

## noProxy Parameter

Adding the `noProxy` parameter enables HTTP services you trust to communicate without using the
forward proxy.

For example, when you enable `noProxy`, you can list HTTP log connections and connections to
upstream services to have them connect directly to Omni Gateway.

When using the `noProxy` parameter in the YAML configuration file to communicate with HTTP logs, you
must list the exact domain name. You cannot list the domain suffix, for example,
`.svc.cluster.local`. You need to list full domain name, `<logging-name>.svc.cluster.local`, for all
HTTP log connections.

The following diagram demonstrates the differences in communication using noProxy:

![Shows the difference between internal connections when <code>noProxy</code> is enabled or disabled](/mulesoft/current/en-us/gateway/1.14/_images/no-proxy-diagram.png)

In the diagram, when you do not enable `noProxy`, Omni Gateway communicates with the internal API
endpoint using the forward proxy. When you enable `noProxy` and list the API Upstream domain, Omni
Gateway communicates directly with the internal API endpoint.

## Verify the Forward Proxy Configuration

To confirm that the Managed Omni Gateway reaches external hosts through the forward proxy:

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

- [Requirements and Limits for Omni Gateway](https://docs.mulesoft.com/gateway/1.14/review-prerequisites)

- [Configuring Outbound TLS for Managed Omni Gateway](https://docs.mulesoft.com/gateway/1.14/managed-outbound-tls-config)

- [Configuring a Forward Proxy for Omni Gateway in Connected Mode](https://docs.mulesoft.com/gateway/1.14/conn-forward-proxy)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f15934eaa935614b8bbd18add13e21131866cfa82c505467a20924a4c425e46
title: Configuring Inbound TLS for Managed Omni Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/managed-inbound-tls-config.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/managed-inbound-tls-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3197a172362cd7b0323ef928a5a0f957824f1f61e850d5aef219dbeb53631621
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

# Configuring Inbound TLS for Managed Omni Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

How you configure inbound TLS for Managed Omni Gateway depends on where you deploy the gateway:

- [CloudHub 2.0](#cloudhub-2)

- [Runtime Fabric on OpenShift](#runtime-fabric-openshift)

## Configure Inbound TLS on CloudHub 2.0

For Managed Omni Gateway deployed on CloudHub 2.0, the CloudHub 2.0 space manages the inbound TLS.

To configure a TLS context for the private space you’re deploying your Managed Omni Gateway to, see
[Configuring Domains and Certificates (TLS Context) for a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-config-domains).
You can’t edit the TLS context for a shared space.

Configuring a TLS context for your private space means all APIs deployed to Managed Omni Gateways in
the private space are HTTPS and secure.

## Configure Inbound TLS on Runtime Fabric on OpenShift

For Managed Omni Gateway deployed on Runtime Fabric on OpenShift, terminate external TLS at an
OpenShift route and re-encrypt traffic to the gateway. This configuration uses two TLS connections:

1.  The external client connects to the OpenShift route, which presents the cluster wildcard
    certificate.

2.  The OpenShift route connects to Managed Omni Gateway, which presents its internal certificate.
    The route validates this certificate by using the destination CA certificate.

You must configure both of these resources together:

- An `HTTPRouteTemplate` resource with `reencrypt` TLS termination, which configures the OpenShift
  route.

- A `PolicyBinding` resource for the `tls` inbound policy, which configures HTTPS on the APIs.

If you configure only the route template, the route can’t connect to the APIs over HTTPS. If you
configure only the policy binding, external clients don’t connect to the gateway through the route
with the cluster wildcard certificate.

Don’t create the OpenShift `Route` resource directly. Instead, create an `HTTPRouteTemplate`
resource. The Runtime Fabric agent renders the template into the `Route` resource and keeps it
reconciled.

### Before You Begin

Before configuring inbound TLS for Managed Omni Gateway on Runtime Fabric, make sure that you have:

- A Managed Omni Gateway deployed to Runtime Fabric. See
  [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/1.14/gateway-managed-set-up).

- The cluster wildcard certificate and private key, in PEM format.

- The CA certificate that signs the internal certificate of Managed Omni Gateway, in PEM format.

### Create the Route Template

1.  Create a YAML file with an `HTTPRouteTemplate` resource:

    ```yaml
    apiVersion: rtf.mulesoft.com/v1
    kind: HTTPRouteTemplate
    metadata:
      name: omni-ingress-reencrypt
      namespace: rtf
    spec:
      baseEndpoints:
        - https://<public-hostname>/
      resources: |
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
        termination: reencrypt
        key: <cluster-wildcard-key-PEM>
        certificate: <cluster-wildcard-cert-PEM>
        caCertificate: <issuing-CA-chain-PEM>
        destinationCACertificate: <omni-gateway-CA-PEM>
    ```

    Set the `tls` parameters as described in [TLS Parameters](#inbound-tls-parameters).

2.  Apply the resource:

    ```ssh
    oc apply -f <file-name>.yaml
    ```

### Configure HTTPS on the APIs

The `reencrypt` route connects to the gateway over HTTPS, so the APIs on Managed Omni Gateway must
also serve HTTPS. To configure HTTPS on the APIs, bind the `tls` inbound policy to them. You must
apply this binding in addition to the `HTTPRouteTemplate` resource that you create in
[Create the Route Template](#create-the-route-template).

1.  Create a YAML file with a `PolicyBinding` resource.

    Inbound TLS applies to the port of each API instance that the binding selects, and to all other
    API instances that share that port. Select the API instances based on the traffic that the
    gateway serves.

    If the gateway serves only inbound traffic, apply HTTPS to all APIs on the gateway by using a
    `Selector` target with no labels:

    ```yaml
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: PolicyBinding
    metadata:
      name: tls-inbound-all-apis
      namespace: <omni-gateway-namespace>
      labels:
        rtf.mulesoft.com/target-id: <omni-gateway-id>
    spec:
      targetRef:
        kind: Selector
        selector:
          kind: ApiInstance
      policyRef:
        name: tls
      config:
        # TLS inbound parameters
    ```

    If the gateway serves as both the ingress and the egress gateway, select one API instance on the
    inbound port `8081`, by its ID. Because inbound TLS applies to the port, all API instances on
    `8081` serve HTTPS, and the egress port `8082` continues to serve HTTP:

    ```yaml
    apiVersion: gateway.mulesoft.com/v1alpha1
    kind: PolicyBinding
    metadata:
      name: tls-inbound-ingress-port
      namespace: <omni-gateway-namespace>
      labels:
        rtf.mulesoft.com/target-id: <omni-gateway-id>
    spec:
      targetRef:
        kind: Selector
        selector:
          kind: ApiInstance
          labels:
            flex.mulesoft.com/apiinstance-id: "<api-instance-id>"
      policyRef:
        name: tls
      config:
        # TLS inbound parameters
    ```

    Replace `<api-instance-id>` with the ID of an API instance on the inbound port. Find the ID in
    API Manager.

    If you delete or re-create this API instance, the binding no longer selects any API instance,
    and the inbound port serves HTTP. After you re-create the API instance, update the ID in the
    binding. To avoid this dependency, deploy separate ingress and egress gateways. See
    [Deploying Agent Network Ingress and Egress Managed Omni Gateways](https://docs.mulesoft.com/gateway/1.14/gateway-managed-ingress-egress).

    In both examples, replace `<omni-gateway-namespace>` with the namespace of the Managed Omni
    Gateway and `<omni-gateway-id>` with the gateway ID from Runtime Manager.

    For the parameters that you can set in `config`, see
    [Transport Layer Security Policy - Inbound](https://docs.mulesoft.com/gateway/1.14/policies-included-tls).

2.  Apply the resource:

    ```ssh
    oc apply -f <file-name>.yaml
    ```

### Verify the Inbound TLS Configuration

After you apply both resources, run the following command from outside the cluster:

```ssh
curl -v https://<public-hostname>
```

The TLS handshake completes and the response presents the cluster wildcard certificate, not the
internal `*.svc.cluster.local` certificate of the gateway.

### TLS Parameters

In the `HTTPRouteTemplate` resource that you create in
[Create the Route Template](#create-the-route-template), set `tls` using these parameters:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>termination</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>Set to <code>reencrypt</code>.</p></div></div></td></tr><tr><td><div><div><p><code>key</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>Private key of the cluster wildcard certificate.</p></div></div></td></tr><tr><td><div><div><p><code>certificate</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>Cluster wildcard certificate that the route presents to external clients.</p></div></div></td></tr><tr><td><div><div><p><code>caCertificate</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>CA chain that issued the cluster wildcard certificate.</p></div></div></td></tr><tr><td><div><div><p><code>destinationCACertificate</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>CA certificate that signs the internal certificate of Managed Omni Gateway. The route uses this CA to validate the gateway.</p></div></div></td></tr></tbody></table>

## See Also

- [Transport Layer Security Policy - Inbound](https://docs.mulesoft.com/gateway/1.14/policies-included-tls)

- [Configuring Outbound TLS for Managed Omni Gateway](https://docs.mulesoft.com/gateway/1.14/managed-outbound-tls-config)

- [Deploy a Managed Omni Gateway](https://docs.mulesoft.com/gateway/1.14/gateway-managed-set-up)

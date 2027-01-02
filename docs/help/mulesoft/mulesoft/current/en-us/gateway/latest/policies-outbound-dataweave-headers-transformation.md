---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f22c54904183afa3bd7d4f0dda25082e116c0e97e2bfe7ecff0ea14c0f082f98
title: DataWeave Headers Transformation Outbound Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-outbound-dataweave-headers-transformation.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-headers-transformation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: edffc05c48cda78839c5375775e0637bad68e23ee5332e202bd70a93fb60bb61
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
keywords: dataweave, headers transformation, transformation, outbound, upstream, api gateway, flex gateway, gateway, policy
---

# DataWeave Headers Transformation Outbound Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy name</strong></p></td><td><p>DataWeave Headers Transformation Outbound</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Transforms the headers of request or response traffic for a specific upstream service with a DataWeave script</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Transformation</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.15.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/outbound-dataweave-headers-transformation-release-notes">DataWeave Headers Transformation Outbound</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p><code>400</code> - The DataWeave script failed to execute or returned an invalid result</p></td></tr></tbody></table>

## Summary

The DataWeave Headers Transformation Outbound policy transforms the headers of request or response
traffic for a specific upstream service with a DataWeave script. It works the same way as the
[DataWeave Headers Transformation](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-headers-transformation) policy, but
you apply it to an upstream service, so it transforms only the traffic for that upstream service. It
can change the headers of requests that Omni Gateway sends to the upstream service, or the headers
of responses that Omni Gateway receives from it.

Use this policy when you want to:

- Add headers that an upstream service requires, so that clients don’t need to send them.

- Rename or remove headers before a request reaches the upstream service, so that the upstream
  service receives only the headers it expects.

- Set headers on an upstream response, based on values from the response body, so that the client
  can read them without parsing the body.

To change the body instead of the headers, use the
[DataWeave Body Transformation Outbound](https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-body-transformation) policy. To
transform traffic for all upstream services at once, use the
[DataWeave Headers Transformation](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-headers-transformation) policy.

## Configure Policy Parameters

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: PolicyBinding
metadata:
  name: dataweave-headers-transformation-outbound
spec:
  targetRef:
    kind: Service
    name: upstream
  policyRef:
    name: dataweave-headers-transformation-outbound-flex
  config:
    script: <string>           // REQUIRED - DataWeave script
    requestFlow: <string>      // REQUIRED - "onRequest" or "onResponse"
    requiresPayload: <boolean> // REQUIRED
```

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>script</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>—</p></div></div></td><td><div><div><p>A DataWeave script that returns a map of header names to values. The script receives <code>attributes.headers</code>. If <code>requiresPayload</code> is <code>true</code>, the script also receives the message body in the <code>payload</code> binding.</p></div></div></td></tr><tr><td><div><div><p><code>requestFlow</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>—</p></div></div></td><td><div><div><p>Whether the policy transforms the request or the response headers. Supported values: <code>onRequest</code> or <code>onResponse</code>.</p></div></div></td></tr><tr><td><div><div><p><code>requiresPayload</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>false</p></div></div></td><td><div><div><p>If <code>true</code>, the script receives the message body in the <code>payload</code> binding, and Omni Gateway buffers the body for the transformation. Enabling this setting can reduce performance.</p></div></div></td></tr></tbody></table>

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

### Basic Configuration

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Element</th><th>Required</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Script</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>The DataWeave script that returns a map of header names to values. The script receives <code>attributes.headers</code>. To test your script, use the <a href="https://dataweave.mulesoft.com/learn/" target="_blank" rel="noopener">DataWeave Playground</a>.</p></div></div></td></tr><tr><td><div><div><p>Requires payload</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Whether the script requires the message body. Enabling this setting can reduce performance.</p></div></div></td></tr><tr><td><div><div><p>Request flow</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Whether the policy transforms the request or the response headers.</p></div></div></td></tr></tbody></table>

## How This Policy Works

The policy transforms the headers of the traffic on the side that Request flow (`requestFlow`) sets.
Set it to **On request** (`onRequest`) to transform the request that Omni Gateway sends to the
upstream service. Set it to **On response** (`onResponse`) to transform the response that Omni
Gateway receives from the upstream service. The other side passes through unchanged.

On the configured side, Omni Gateway removes the existing headers and runs the script. The script
must return a map. Each entry in the map becomes a header. For a header with multiple values, use a
list of values.

### Payload Handling

How the policy handles the body on the configured side depends on Requires payload
(`requiresPayload`):

- `false`: The policy reads headers only and doesn’t buffer the body.

- `true`: The policy buffers the full body so that the script can read `payload`.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

To avoid buffering, set `requiresPayload` to `false` and write the script to use only
`attributes.headers`.

## Example Configurations

The following examples demonstrate common configuration patterns for the DataWeave Headers
Transformation Outbound policy.

### Add Headers Conditionally

This example sets headers on the request that Omni Gateway sends to the upstream service. When the
`custom-client-header` header is `fixed_client`, the script replaces it with
`custom-123123231231231231`. Otherwise, the script uses the header value, or `client-id-not-set` if
the header is missing:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: PolicyBinding
metadata:
  name: dataweave-headers-transformation-outbound
spec:
  targetRef:
    kind: Service
    name: upstream
  policyRef:
    name: dataweave-headers-transformation-outbound-flex
  config:
    requestFlow: onRequest
    requiresPayload: false
    script: |
      {
        "custom_client_secret": "fixed_secret_123123231231231231",
        "custom_client_id": if (attributes.headers.'custom-client-header'?)
          attributes.headers.'custom-client-header' match {
            case literalMatch: "fixed_client" -> "custom-123123231231231231"
            else -> attributes.headers.'custom-client-header'
          }
        else "client-id-not-set"
      }
```

### Add Headers from the Payload

This example appends headers that use values from the payload. Because the script reads `payload`,
`requiresPayload` is `true`:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: PolicyBinding
metadata:
  name: dataweave-headers-transformation-outbound
spec:
  targetRef:
    kind: Service
    name: upstream
  policyRef:
    name: dataweave-headers-transformation-outbound-flex
  config:
    requestFlow: onRequest
    requiresPayload: true
    script: |
      attributes.headers ++ {
        "custom_client_id_from_payload": payload.id,
        "custom_client_secret_from_payload": payload.secret
      }
```

## See Also

- [DataWeave Body Transformation Outbound Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-body-transformation)

- [DataWeave Headers Transformation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-headers-transformation)

- [DataWeave Support in Omni Gateway Policies](https://docs.mulesoft.com/gateway/latest/policies-dataweave-support)

- [Outbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory)

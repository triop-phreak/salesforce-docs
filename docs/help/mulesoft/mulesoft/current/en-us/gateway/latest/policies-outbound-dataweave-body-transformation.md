---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a8229acc5c44d9d78ff570418b1f0c2b59aecc4e3d05918b46730acadd58d7d3
title: DataWeave Body Transformation Outbound Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-outbound-dataweave-body-transformation.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-body-transformation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e2baba6a5b9ef4ac0ec7add4f333ef69bc563c68f52eee21513a75084a21c001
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
keywords: dataweave, body transformation, transformation, outbound, upstream, api gateway, flex gateway, gateway, policy
---

# DataWeave Body Transformation Outbound Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy name</strong></p></td><td><p>DataWeave Body Transformation Outbound</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Transforms the body of request or response traffic for a specific upstream service with a DataWeave script</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>Transformation</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.15.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/outbound-dataweave-body-transformation-release-notes">DataWeave Body Transformation Outbound</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p><code>400</code> - The DataWeave script failed to execute or returned an invalid result</p></td></tr></tbody></table>

## Summary

The DataWeave Body Transformation Outbound policy transforms the body of request or response traffic
for a specific upstream service with a DataWeave script. It works the same way as the
[DataWeave Body Transformation](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-body-transformation) policy, but you
apply it to an upstream service, so it transforms only the traffic for that upstream service. It can
change the body of requests that Omni Gateway sends to the upstream service, or the body of
responses that Omni Gateway receives from it.

Use this policy when you want to:

- Reshape a request body to match the format that an upstream service expects, so that clients don’t
  need to change how they call the API.

- Reshape an upstream response body before it reaches the client, so that you can remove, rename, or
  combine fields.

- Convert a body between formats, such as JSON and XML, by declaring an output MIME type in the
  script.

To change headers instead of the body, use the
[DataWeave Headers Transformation Outbound](https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-headers-transformation)
policy. To transform traffic for all upstream services at once, use the
[DataWeave Body Transformation](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-body-transformation) policy.

## Configure Policy Parameters

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: PolicyBinding
metadata:
  name: dataweave-body-transformation-outbound
spec:
  targetRef:
    kind: Service
    name: upstream
  policyRef:
    name: dataweave-body-transformation-outbound-flex
  config:
    script: <string>        // REQUIRED - DataWeave script
    requestFlow: <string>   // REQUIRED - "onRequest" or "onResponse"
```

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>script</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>—</p></div></div></td><td><div><div><p>A DataWeave script that transforms the body. The script receives <code>attributes.headers</code> and <code>payload</code>. When you need a specific output format, declare the output MIME type in the script, such as <code>output application/json</code>.</p></div></div></td></tr><tr><td><div><div><p><code>requestFlow</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>—</p></div></div></td><td><div><div><p>Whether the policy transforms the request or the response body. Supported values: <code>onRequest</code> or <code>onResponse</code>.</p></div></div></td></tr></tbody></table>

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

### Basic Configuration

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Element</th><th>Required</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Script</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>The DataWeave script that transforms the body. The script receives <code>attributes.headers</code> and <code>payload</code>. To test your script, use the <a href="https://dataweave.mulesoft.com/learn/" target="_blank" rel="noopener">DataWeave Playground</a>.</p></div></div></td></tr><tr><td><div><div><p>Request flow</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Whether the policy transforms the request or the response body.</p></div></div></td></tr></tbody></table>

## How This Policy Works

The policy transforms the body of the traffic on the side that Request flow (`requestFlow`) sets.
Set it to **On request** (`onRequest`) to transform the request that Omni Gateway sends to the
upstream service. Set it to **On response** (`onResponse`) to transform the response that Omni
Gateway receives from the upstream service. The other side passes through unchanged.

The script receives the request or response headers in `attributes.headers` and the body in
`payload`, and the value that the script returns becomes the new body. If the script declares an
output MIME type, such as `output application/json`, Omni Gateway uses it as the `Content-Type` of
the transformed body. Otherwise, Omni Gateway keeps the original `Content-Type`.

### Payload Handling

The policy buffers the full body on the configured side, runs the script, and then updates the
`Content-Length` header. Server-sent event (SSE) bodies, which have the `text/event-stream` content
type, aren’t buffered. The policy transforms SSE bodies one event at a time and removes the
`Content-Length` header instead of updating it.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

## Example Configurations

These examples demonstrate common configuration patterns for the DataWeave Body Transformation
Outbound policy.

### Transform the Request Body

This example transforms the request body that Omni Gateway sends to the upstream service. The new
body includes the value of the `custom-client-header` header and fields from the original payload:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: PolicyBinding
metadata:
  name: dataweave-body-transformation-outbound
spec:
  targetRef:
    kind: Service
    name: upstream
  policyRef:
    name: dataweave-body-transformation-outbound-flex
  config:
    requestFlow: onRequest
    script: |
      {
        "id": attributes.headers.'custom-client-header',
        "username": payload.name ++ payload.surname
      }
```

### Transform the Response Body and Set the Output Format

This example transforms the response body from the upstream service and sets the output format to
XML:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: PolicyBinding
metadata:
  name: dataweave-body-transformation-outbound
spec:
  targetRef:
    kind: Service
    name: upstream
  policyRef:
    name: dataweave-body-transformation-outbound-flex
  config:
    requestFlow: onResponse
    script: |
      output application/xml
      ---
      {
        "trace": attributes.headers.'X-Amzn-Trace-Id',
        "custom-data": "custom-value"
      }
```

## See Also

- [DataWeave Headers Transformation Outbound Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-dataweave-headers-transformation)

- [DataWeave Body Transformation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-dataweave-body-transformation)

- [DataWeave Support in Omni Gateway Policies](https://docs.mulesoft.com/gateway/latest/policies-dataweave-support)

- [Outbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory)

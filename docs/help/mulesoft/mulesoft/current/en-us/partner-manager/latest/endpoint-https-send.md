---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 278a1fe4efcf48a309b973a3ab7c4b5ca144c8c917589162da89c196450afa74
title: HTTP and HTTPS Send Endpoint Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/endpoint-https-send.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/endpoint-https-send
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72a825ca0fa7ab3bb4c0327cd99e7f5d1d0829933d03aea426cdd3ece63b7500
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# HTTP and HTTPS Send Endpoint Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

HTTP(S) send endpoint settings configure where to send B2B messages transmitted over HTTP or HTTPS.
There are two types of HTTP(S) send endpoints:

- Send to Partners

  - Target endpoint in an outbound message flow through which transformed B2B messages are sent to
    the partners either directly or via a third-party connection

  - Acknowledgement endpoint in an inbound message flow

  A host, partner, or third-party connection can own HTTP(S) Send to Partners endpoints.

- Target at Host

  Target endpoint in an inbound message flow through which transformed messages are sent to the
  backend applications.

  Only a host can own HTTP(S) Target at Host endpoints.

Create HTTP(S) send endpoints by configuring these settings on the host, partner, or third-party
connection page. You can also create these endpoints when you configure an outbound message flow.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Owner</p></td><td><p>Host, partner, or third-party connection that owns the endpoint.</p></td><td><p>x</p></td></tr><tr><td><p>Usage</p></td><td><p>Endpoint function (<code>Send to partners</code> or <code>Target at host</code>).</p></td><td><p>x</p></td></tr><tr><td><p>Protocol</p></td><td><p>Protocol that the endpoint supports (<code>HTTP</code> or <code>HTTPS</code>).</p></td><td><p>x</p></td></tr><tr><td><p>Partition</p></td><td><p>Runtime deployment partition for the endpoint. Select <code>default</code> to deploy the endpoint to the shared environment runtime application. To deploy the endpoint to an isolated Mule application with dedicated compute capacity, select a custom partition that’s configured in <strong>&lt;host&gt;</strong> &gt; <strong>Global endpoint settings</strong>. The default is <code>default</code>.</p></td><td></td></tr><tr><td><p>Endpoint Name</p></td><td><p>Automatically generated name used to identify the endpoint, which you can subsequently modify manually.</p></td><td><p>x</p></td></tr><tr><td><p>Description</p></td><td><p>User-supplied value that describes the purpose the endpoint.</p></td><td></td></tr><tr><td><p>URL</p></td><td><p>Target HTTP(S) service to which to send transformed X12, EDIFACT, JSON, XML, or CSV messages. The URL must be accessible from the runtime environment that processes your B2B integrations. Enter a well-formed URL (including the path) that specifies where to send the request, for example: <code>https://www.mulesoft.com/sendRequest</code></p></td><td><p>x</p></td></tr><tr><td><p>Store response payloads</p></td><td><p>When selected, Partner Manager saves all HTTP response bodies and HTTP response status codes to payload storage for runtime calls on this endpoint, for both success and failure responses. When deselected, Partner Manager doesn’t store response payloads unless a failure condition expression evaluates to <code>true</code>. Endpoints created before this option was available keep it deselected and have no failure condition expression, so their behavior doesn’t change. To change this behavior, select this option, add a failure condition expression, or both.</p></td><td></td></tr><tr><td><p>Headers map (optional)</p></td><td><p>Uploaded DataWeave (<code>.dwl</code>) script that dynamically generates custom HTTP request headers, evaluated against the source document. The script must return an array of <code>{ name, value }</code> objects. Custom headers override standard headers that have the same name. For more information, see <a href="#headers-map">Headers Map</a>.</p></td><td></td></tr><tr><td><p>Failure Condition Expression (optional)</p></td><td><p>DataWeave expression that Partner Manager evaluates against the HTTP response of a 2xx call. If the expression returns <code>true</code> or an object with <code>failure: true</code>, Partner Manager marks the transmission as failed with the <code>APP:DELIVERY_FAILED</code> error and stores the response payload. For more information, see <a href="#failure-condition-expression">Failure Condition Expression</a>.</p></td><td></td></tr><tr><td><p>Response Timeout (in milliseconds)</p></td><td><p>Maximum time, in milliseconds, for the request element to block the execution of a flow that is waiting for the HTTP response. The default is 15000 milliseconds.</p></td><td><p>x</p></td></tr><tr><td><p>Retry interval (in seconds)</p></td><td><p>Frequency of reconnection attempts when unable to connect to the remote HTTP(S) service. The default is 60 seconds.</p></td><td><p>x</p></td></tr><tr><td><p>Maximum retry attempts</p></td><td><p>Maximum number of reconnection attempts. To prevent Partner Manager from retrying after an initial connection failure, set this value to <code>0</code>. The default is <code>3</code>.</p></td><td><p>x</p></td></tr><tr><td><p>Authentication type</p></td><td><div><div><p>Authentication method used to protect the HTTP(S) endpoint. Values are:</p></div><div><ul><li><p>None</p><div><p>No authentication</p></div></li><li><p><a href="#api-key">API key</a></p></li><li><p><a href="#basic">Basic</a></p></li><li><p><a href="#client-credentials">Client Credentials</a></p></li><li><p><a href="#oauth-token">OAuth Token</a></p></li></ul></div></div></td><td><p>x</p></td></tr><tr><td><p>Certificate (TLS Context)</p></td><td><div><div><p>(Applies to HTTPS endpoints) SSL certificate. Values are:</p></div><div><ul><li><p>Use CA-signed certificates</p><div><p>Uses a certificate that was issued and signed by a certificate authority (CA). With this option, you don’t need to upload an additional certificate.</p></div></li><li><p>Use a self-signed certificate</p><div><p>Uses a certificate that was not issued or signed by a CA. With this option, you must either select an existing certificate or upload a new certificate in <code>&lt;certifcate name&gt;.PEM</code> format.</p></div></li><li><p>Allow insecure connection</p><div><p>Allows an insecure connection that doesn’t perform certificate validation.</p></div></li></ul></div></div></td><td><p>x</p></td></tr></tbody></table>

## Headers Map

To add custom or dynamic HTTP headers to outbound requests, upload a DataWeave (`.dwl`) script in
the **Headers map (optional)** field.

- Execution context

  The Document Processing Service evaluates the script against the source document.

- Available variables

  - `payload`: The source document payload.

  - System metadata: `transmissionId`, `messageId`, `BusKey`, and `customAttributes`.

  - `b2bMessageContext`: Provides access to `sourceProtocol` and to `customProtocolHeaders`, which
    contains the inbound `X-APM-*` request headers. For more information, see
    [Accessing Source Message Attributes](https://docs.mulesoft.com/partner-manager/latest/access-source-message-attributes).

- Return requirement

  The script must output `application/java` as an array of key-value objects:
  `[ { name: String, value: String } ]`.

- Merge and conflict behavior

  Partner Manager merges the output headers into the outbound HTTP request. If a custom header
  conflicts with a standard header, the custom header takes precedence.

- Error handling

  The headers map is optional and non-fatal. If you don’t upload a script, or if the script fails
  during evaluation, Partner Manager sends the transmission without custom headers.

This example script generates dynamic headers:

```dwl
%dw 2.0
output application/java
---
[
  {
    name: "X-Purchase-Order-Id",
    value: payload.PurchaseOrderCommunicationABO.PurchaseOrder.PurchaseOrderHeaderId as String
  },
  {
    name: "X-Transmission-Id",
    value: transmissionId
  },
  {
    name: "X-Source-System",
    value: "AnypointPartnerManager"
  }
]
```

## Failure Condition Expression

By default, Partner Manager marks an outbound HTTP call as **Delivered** when it receives a 2xx
response, and **Failed** when it receives any non-2xx response. Use the **Failure Condition
Expression** field to flag application-level or business-level failures returned in the body or
headers of a 2xx response.

- Execution order

  Non-2xx responses always trigger a failure. Partner Manager evaluates the expression only when the
  response status code is 2xx.

- Available variables

  - `payload`: The HTTP response body.

  - `statusCode`: The integer HTTP response status code, for example, `200` or `207`.

  - `headers`: The map of HTTP response headers, with case-insensitive keys.

- Response persistence

  When the expression flags a failure, Partner Manager stores the response payload, even if **Store
  response payloads** isn’t selected.

The expression can return either of these formats:

- Structured object

  Returns `{ failure: Boolean, failureReason: String }`. The `failureReason` value, up to 250
  characters, appears as the error message in activity tracking.

  ```dwl
  %dw 2.0
  output application/java
  ---
  {
    failure: payload.processingStatus == "FAILED",
    failureReason: payload.errorDescription default "Target partner rejected the shipment authorization"
  }
  ```

- Boolean

  Returns `true` or `false`. When the expression returns `true`, Partner Manager marks the
  transmission as failed with a generic system message.

  This example flags a failure based on the response body:

  ```dwl
  %dw 2.0
  output application/java
  ---
  payload.status == "REJECTED"
  ```

  This example flags a failure based on a response header:

  ```dwl
  %dw 2.0
  output application/java
  ---
  headers.processingError == "true"
  ```

  This example flags a failure based on the HTTP status code:

  ```dwl
  %dw 2.0
  output application/java
  ---
  statusCode == 207
  ```

## API Key Authentication

Authentication type that requires a valid API key in the HTTP request header.

Use the following settings to configure API Key authentication:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>HTTP Header Name</p></td><td><p>HTTP header parameter associated with the API key value.</p></td><td><p>x</p></td></tr><tr><td><p>API Key</p></td><td><p>Value of the API key.</p><p>After saving your new or reconfigured endpoint, you cannot subsequently retrieve or modify the API key.</p></td><td><p>x</p></td></tr><tr><td><p>Certificate</p></td><td><p>Certificate to use for authentication.</p></td><td></td></tr></tbody></table>

### Basic Authentication

Authentication type that requires a username and password in the HTTP or HTTP request header.

Use the following settings to configure Basic authentication:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Username</p></td><td><p>Username to use when making a request.</p></td><td><p>x</p></td></tr><tr><td><p>Password</p></td><td><p>Password to use when making a request.</p></td><td><p>x</p></td></tr></tbody></table>

### Client Credentials Authentication

Authentication type that requires a valid client ID and client secret in the HTTP or HTTPS request
header.

Use the following settings to configure Credit Credentials authentication:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Client ID header name</p></td><td><p>HTTP header name that the client ID uses to call the endpoint URL. Default is <code>"client_id"</code>.</p></td><td><p>x</p></td></tr><tr><td><p>Client ID header value</p></td><td><p>HTTP header value for the client ID.</p></td><td><p>x</p></td></tr><tr><td><p>Client secret header name</p></td><td><p>HTTP header name for the client secret. Default is <code>"client_secret"</code>.</p></td><td><p>x</p></td></tr><tr><td><p>Client secret header value</p></td><td><p>HTTP header value for the client secret.</p></td><td><p>x</p></td></tr></tbody></table>

### OAuth Token Authentication

Authentication type that requires a valid OAuth token in the HTTP or HTTPS request header.

Use the following settings to configure OAuth Token authentication:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Name</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><p>Token URL</p></td><td><p>URL of the authentication server that provides access tokens.</p></td><td><p>x</p></td></tr><tr><td><p>Client ID</p></td><td><p>Client ID provided when registering your application with the authorization server.</p></td><td><p>x</p></td></tr><tr><td><p>Client Secret</p></td><td><p>Client secret provided when registering your application with the authorization server.</p></td><td><p>x</p></td></tr><tr><td><p>Scope</p></td><td><p>Permissions granted to a client application. Enter values as a space-separated list, where each string represents a permission requested by the client application. The field only applies to HTTP endpoints.</p></td><td><p>No</p></td></tr></tbody></table>

## See Also

- [Endpoints](https://docs.mulesoft.com/partner-manager/latest/endpoints)

- [Creating Endpoints](https://docs.mulesoft.com/partner-manager/latest/create-endpoint)

- [Managing Partner and Third-Party Connection Certificates](https://docs.mulesoft.com/partner-manager/latest/manage-partner-certificates)

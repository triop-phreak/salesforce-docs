---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b0762be75d2fe96e15dd6a6aa86766a4b4b29f4b2f0b1438b943aff81dbda22
title: A2A v1 Personally Identifiable Information (PII) Detector Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-a2a-v1-pii-detector.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-a2a-v1-pii-detector
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 770721cf00187e2bb70fb29fb87f2b5c1866becf41292abd268764b001a48c13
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
keywords: api gateway, flex gateway, gateway, policy
---

# A2A v1 Personally Identifiable Information (PII) Detector Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>A2A v1 PII Detector</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Detects personally identifiable information (PII) in A2A v1 requests</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>A2A</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.13.0</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/a2a-v1-pii-detector-release-notes">A2A v1 Personally Identifiable Information (PII) Detector Policy</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p>403: Forbidden: PII detected and action is set to Reject</p></td></tr></tbody></table>

## Summary

The A2A v1 PII Detector policy detects personally identifiable information (PII) in A2A v1.0 agent
requests across all three transport protocols: JSON-RPC, HTTP+JSON, and gRPC. This policy scans the
message content of `SendMessage` and `SendStreamingMessage` requests for configured PII patterns and
can either reject the request, log the detection, or log and mask the sensitive data.

The policy scans only the text parts of message content (`Part::Text` entries in `message.parts[]`).
File references (`Part::File`) and structured data (`Part::Data`) are not scanned. Read-only methods
like `GetTask`, `ListTasks`, and agent card requests pass through without inspection.

When PII is detected and the action is set to `Reject`, the policy returns an appropriate error
response in the request’s transport protocol format. A policy violation is always reported when PII
is detected, regardless of the configured action.

> [!NOTE] This policy is designed for A2A v1.0 traffic only. For pre-v1.0 A2A traffic, use the
> [A2A PII Detector Policy](https://docs.mulesoft.com/gateway/latest/policies-included-a2a-pii-detector).

## Payload Handling

The A2A v1 PII Detector policy processes only requests. Responses pass through unchanged.

The policy always buffers the full request body, including requests that aren’t A2A requests.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

## Configure Policy Parameters

### Omni Gateway Local Mode

The A2A v1 PII Detector policy isn’t supported in Local Mode.

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Element</th><th>Description</th><th>Required</th><th>Default</th></tr></thead><tbody><tr><td><div><div><p>PII Types</p></div></div></td><td><div><div><p>Array that defines the types of PII to detect. You can select multiple PII types. Supported values are <code>Email</code>, <code>US SSN</code>, <code>Credit Card</code>, <code>Phone Number</code>.<br>For more information, see <a href="#pii-types">PII Types</a>.</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>None</p></div></div></td></tr><tr><td><div><div><p>Custom PII Patterns</p></div></div></td><td><div><div><p>Optional array of custom regex patterns for detecting additional PII types beyond the built-in ones. Each pattern requires a <code>name</code> and a <code>pattern</code> (regular expression).<br>For more information, see <a href="#custom-patterns">Custom PII Patterns</a>.</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Empty array</p></div></div></td></tr><tr><td><div><div><p>Action</p></div></div></td><td><div><div><p>Action to take when PII is detected. Supported values are:</p></div><div><ul><li><p><code>Reject</code>: Blocks the request and returns a 403 Forbidden error</p></li><li><p><code>Log</code>: Allows the request to continue but logs the PII detection</p></li><li><p><code>Log and mask</code>: Allows the request to continue, logs the detection, and masks the sensitive data in logs</p></li></ul></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p><code>Log</code></p></div></div></td></tr></tbody></table>

### PII Types

When you configure an A2A v1 PII Detector policy, you can choose which types of PII to detect.

This table describes the types of PII this policy can detect:

<table><colgroup><col> <col></colgroup><thead><tr><th>PII Type</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Email</p></div></div></td><td><div><div><p>Standard email addresses such as <code>User.Name+tag@example.com</code></p></div></div></td></tr><tr><td><div><div><p>US SSN</p></div></div></td><td><div><div><p>United States Social Security Numbers (SSNs) in the standard format: <code>XXX-XX-XXXX</code> where each <code>X</code> is a digit. For example: <code>123-45-6789</code>.</p></div></div></td></tr><tr><td><div><div><p>Credit Card</p></div></div></td><td><div><div><p>Credit card numbers in the form of four groups of four digits, separated by optional spaces or hyphens. Examples: <code>1234-5678-9012-3456</code>, <code>1234 5678 9012 3456</code>, or <code>1234567890123456</code>.</p></div></div></td></tr><tr><td><div><div><p>Phone Number</p></div></div></td><td><div><div><p>United States phone numbers in various formats, with or without country code, parentheses, spaces, hyphens, or dots. Examples: <code>123-456-7890</code>, <code>(123) 456-7890</code>, <code>123.456.7890</code>, <code>+1 123 456 7890</code>, or <code>1234567890123456</code>.</p></div></div></td></tr></tbody></table>

### Custom PII Patterns

In addition to the built-in PII types, you can define custom patterns to detect
organization-specific sensitive data. Each custom pattern consists of:

- **Pattern Name**: A descriptive name to identify this PII pattern in detection results

- **Regex Pattern**: A regular expression pattern to match the sensitive data

Custom patterns are evaluated alongside the built-in PII types.

## How This Policy Works

The A2A v1 PII Detector policy scans A2A v1.0 requests for PII across all three transport protocols:
JSON-RPC, HTTP+JSON, and gRPC.

### Request Scanning

The policy scans only these A2A v1.0 methods:

- `SendMessage`

- `SendStreamingMessage`

For each request, the policy inspects `params.message.parts[]` and scans only `Part::Text` entries.
File references (`Part::File`) and structured data (`Part::Data`) are not scanned.

Read-only methods such as `GetTask`, `ListTasks`, and agent card requests pass through without
inspection. Non-A2A traffic also passes through unchanged.

The policy stops scanning at the first PII detection and applies the configured action to the entire
request.

Based on the configured action:

- **Reject**: Blocks the request and returns an error response in the transport’s format. The
  upstream agent never receives the request.

- **Log**: Forwards the request unchanged and logs findings with actual PII values.

- **Log and mask**: Forwards the request unchanged and logs findings with masked values. Masking
  preserves some characters (for example, email domains, last digits of SSNs) while obscuring
  sensitive portions.

> [!NOTE] The **Log** and **Log and mask** actions forward the request with raw PII to the upstream
> agent. Only **Reject** prevents PII from reaching the agent.

### Response Handling

Unlike the pre-v1.0 A2A PII Detector policy, the A2A v1 PII Detector policy does not scan responses.
This policy is request-only by design.

## Response on Reject

When the policy blocks a request (action set to **Reject**), it returns an error response in the
format appropriate for the transport protocol.

### JSON-RPC Transport

HTTP 403 with a JSON-RPC 2.0 error response:

```json
{
  "jsonrpc": "2.0",
  "id": null,
  "error": {
    "code": -32600,
    "message": "Request contains PII data: US SSN: 123-45-6789",
    "data": [
      {
        "@type": "type.googleapis.com/google.rpc.ErrorInfo",
        "domain": "a2a-protocol.org",
        "reason": "FORBIDDEN",
        "metadata": {
          "detail": "Request contains PII data: US SSN: 123-45-6789"
        }
      }
    ]
  }
}
```

The error code `-32600` maps to the A2A v1.0 `FORBIDDEN` reason code.

### HTTP+JSON Transport

HTTP 403 with a Google RPC Status error response:

```json
{
  "error": {
    "code": 403,
    "message": "Request contains PII data: US SSN: 123-45-6789",
    "details": [
      {
        "@type": "type.googleapis.com/google.rpc.ErrorInfo",
        "domain": "a2a-protocol.org",
        "reason": "FORBIDDEN",
        "metadata": {
          "detail": "Request contains PII data: US SSN: 123-45-6789"
        }
      }
    ]
  }
}
```

### gRPC Transport

HTTP 200 with gRPC status headers:

grpc-status: 7 grpc-message: Request%20contains%20PII%20data%3A%20US%20SSN%3A%20123-45-6789

The `grpc-status` code `7` corresponds to `PERMISSION_DENIED`. The response body is empty.

## Examples

### Basic Configuration

This example shows a basic configuration that detects US SSNs and credit card numbers, and rejects
requests containing PII:

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: PolicyBinding
metadata:
  name: a2a-v1-pii-detector
spec:
  targetRef:
    kind: ApiInstance
    name: my-a2a-v1-agent
  policyRef:
    name: a-two-a-v1-pii-detector-flex
  config:
    entities:
      - US SSN
      - Credit Card
    action: Reject
```

### Configuration with Custom Patterns

This example shows a configuration that detects email addresses along with a custom pattern for
internal project codes. The policy logs detections and masks the sensitive data:

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: PolicyBinding
metadata:
  name: a2a-v1-pii-detector-custom
spec:
  targetRef:
    kind: ApiInstance
    name: my-a2a-v1-agent
  policyRef:
    name: a-two-a-v1-pii-detector-flex
  config:
    entities:
      - Email
    customPatterns:
      - name: Internal Project Code
        pattern: "PROJ-[A-Z0-9]{6}"
      - name: Employee ID
        pattern: 'EMP-\d{5}'
    action: Log and mask
```

## Logging Examples

This example shows an A2A v1 request containing multiple PII types and the corresponding log output
for different action configurations.

Sample request:

```json
{
  "jsonrpc": "2.0",
  "method": "SendMessage",
  "params": {
    "message": {
      "parts": [
        {
          "kind": "text",
          "text": "Contact me at john.doe@example.com or call (555) 123-4567. My SSN is 123-45-6789."
        }
      ]
    }
  }
}
```

- Log

- Log and mask

- Reject

When the action is set to **Log**, the policy logs detected PII with the actual values:

```json
[accessLog] Request: `Contact me at john.doe@example.com or call (555) 123-4567. My SSN is 123-45-6789.` has sensitive data: [
  {
    "pii_type": "Email",
    "value": "john.doe@example.com",
    "start": 14,
    "end": 34
  },
  {
    "pii_type": "Phone Number",
    "value": "(555) 123-4567",
    "start": 43,
    "end": 57
  },
  {
    "pii_type": "US SSN",
    "value": "123-45-6789",
    "start": 70,
    "end": 81
  }
]
```

When the action is set to **Log and mask**, the policy logs detected PII with masked values:

```json
[accessLog] Request: `Contact me at ********@example.com or call (***) ***-4567. My SSN is ***-**-6789.` has sensitive data: [
  {
    "pii_type": "Email",
    "masked_value": "********@example.com",
    "start": 14,
    "end": 34
  },
  {
    "pii_type": "Phone Number",
    "masked_value": "(***) ***-4567",
    "start": 43,
    "end": 57
  },
  {
    "pii_type": "US SSN",
    "masked_value": "***-**-6789",
    "start": 70,
    "end": 81
  }
]
```

When the action is set to **Reject**, the policy blocks the request and returns an error response in
the transport’s format. The upstream agent never receives the original request containing PII.

For this JSON-RPC request, the response would be:

```json
{
  "jsonrpc": "2.0",
  "id": null,
  "error": {
    "code": -32600,
    "message": "Request contains PII data: US SSN: 123-45-6789",
    "data": [
      {
        "@type": "type.googleapis.com/google.rpc.ErrorInfo",
        "domain": "a2a-protocol.org",
        "reason": "FORBIDDEN",
        "metadata": {
          "detail": "Request contains PII data: US SSN: 123-45-6789"
        }
      }
    ]
  }
}
```

A policy violation is reported for monitoring purposes.

### Custom Pattern Example

This example shows detection of a custom AWS Access Key pattern in a request:

```json
{
  "jsonrpc": "2.0",
  "method": "SendMessage",
  "params": {
    "message": {
      "parts": [
        {
          "kind": "text",
          "text": "Use this AWS key: AKIAIOSFODNN7EXAMPLE for deployment"
        }
      ]
    }
  }
}
```

With a custom pattern configured (`name: AWS Access Key`, `pattern: AKIA[0-9A-Z]{16}`), the policy
logs:

```json
[accessLog] Request: `Use this AWS key: AKIAIOSFODNN7EXAMPLE for deployment` has sensitive data: [
  {
    "pii_type": "AWS Access Key",
    "value": "AKIAIOSFODNN7EXAMPLE",
    "start": 18,
    "end": 38
  }
]
```

## Edge Cases

The policy passes through these requests without scanning:

- Non-A2A traffic

- A2A methods other than `SendMessage` and `SendStreamingMessage` (such as `GetTask`, `ListTasks`,
  agent card requests)

- Requests with missing or malformed `params`

- Message parts with types other than `Part::Text` (`Part::File` and `Part::Data` are not scanned)

- Empty text parts

If a regex engine error occurs while scanning a text part, the error is logged and that part is
skipped, but remaining parts continue to be scanned.

## Compliance and Data Flow

This table shows where raw PII values appear based on the configured action.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>Request Body on Wire</th><th>Access Log</th></tr></thead><tbody><tr><td><p>Reject</p></td><td><p>Blocked (error response; raw PII values may appear in error message)</p></td><td><p>No log emitted on reject</p></td></tr><tr><td><p>Log</p></td><td><p>Forwarded unchanged (raw PII flows upstream)</p></td><td><p>Raw</p></td></tr><tr><td><p>Log and mask</p></td><td><p>Forwarded unchanged (raw PII flows upstream)</p></td><td><p>Masked</p></td></tr></tbody></table>

> [!IMPORTANT] The **Log and mask** action only masks the access log, not the request body. Raw PII
> still flows to the upstream agent when using **Log** or **Log and mask** actions. Only **Reject**
> prevents PII from reaching the agent.

> [!NOTE] The A2A v1 PII Detector policy scans requests only. It does not scan responses. For
> pre-v1.0 A2A traffic that requires both request and response scanning, use the
> [A2A PII Detector Policy](https://docs.mulesoft.com/gateway/latest/policies-included-a2a-pii-detector).

## See Also

- [A2A PII Detector Policy](https://docs.mulesoft.com/gateway/latest/policies-included-a2a-pii-detector) (for pre-v1.0 A2A traffic)

- [MCP PII Detector Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-pii-detector)

- [LLM PII Detection Policy](https://docs.mulesoft.com/gateway/latest/policies-included-llm-pii-detection)

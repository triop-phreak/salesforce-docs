---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e80ac9741485e94fa16902568de64c5c125296535f479d9e810214009a89c921
title: AI Gateway Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-ai-gateway.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-ai-gateway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d89ce70765bfd3a6b7ff2fd0ce1bf92a50f1931f1cd969c72430d7e2b0e7604
products:
  - Agentforce
---
# AI Gateway Errors

The AI Gateway routes requests from Agentforce features to AI capabilities, including text generation, file uploads, and trust and content quality checks. Errors from this service typically indicate that a request was missing required information or wasn't permitted, that a capability, model, or provider isn't supported, or that an upstream service was temporarily unavailable.

## AIGW_INTERNAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AIGW_INTERNAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AUTH_C2C_CACHE_READ_FAILED

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AUTH_C2C_CACHE_READ_FAILED`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AUTH_C2C_DECRYPT_FAILED

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AUTH_C2C_DECRYPT_FAILED`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AUTOLOAD_INVALID_AUTH_SECRET

Salesforce couldn't complete the request because the authentication secret in the request isn't valid.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AUTOLOAD_INVALID_AUTH_SECRET`
- The approximate time the error occurred in UTC

## AUTOLOAD_RESPONSE_EMPTY

A service that the request depends on returned an empty response. This issue is usually temporary.

This error occurs when:

- A service that the request depends on returned an error or an empty response.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AUTOLOAD_RESPONSE_EMPTY`
- The approximate time the error occurred in UTC

## AUTOLOAD_UNSUPPORTED_AUTH

Salesforce couldn't complete the request because the authentication type in the request isn't supported.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AUTOLOAD_UNSUPPORTED_AUTH`
- The approximate time the error occurred in UTC

## AUTOLOAD_UNSUPPORTED_PROVIDER

Salesforce couldn't complete the request because the provider in the request isn't supported.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AUTOLOAD_UNSUPPORTED_PROVIDER`
- The approximate time the error occurred in UTC

## CAPABILITY_NOT_SUPPORTED

Salesforce couldn't complete the request because the model it uses doesn't support this type of request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CAPABILITY_NOT_SUPPORTED`
- The approximate time the error occurred in UTC

## CLIENT_ERROR

Salesforce couldn't process the request because it contains invalid input. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CLIENT_ERROR`
- The approximate time the error occurred in UTC

## CONFLICT

The request couldn't be completed because it conflicts with the current state of the item that it changes. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CONFLICT`
- The approximate time the error occurred in UTC

## CONTENT_QUALITY_GATEWAY_ERROR

Salesforce couldn't complete a content quality check because the language model service didn't respond. This issue is usually temporary.

This error occurs when:

- A service that the content quality check depends on couldn't complete the evaluation.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CONTENT_QUALITY_GATEWAY_ERROR`
- The approximate time the error occurred in UTC

## CONTENT_QUALITY_POST_PROCESS_FAILURE

Salesforce couldn't process the result of a content quality check. This issue is usually temporary.

This error occurs when:

- The service couldn't process the evaluation result.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CONTENT_QUALITY_POST_PROCESS_FAILURE`
- The approximate time the error occurred in UTC

## CONTENT_QUALITY_PROMPT_LIMIT_EXCEEDED

Salesforce couldn't run a content quality check because the input is larger than the supported limit. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CONTENT_QUALITY_PROMPT_LIMIT_EXCEEDED`
- The approximate time the error occurred in UTC

## CONTENT_QUALITY_UNSUPPORTED_METRIC

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CONTENT_QUALITY_UNSUPPORTED_METRIC`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## DATA_PLATFORM_TOKEN_PARSE_FAILED

Salesforce couldn't read the authorization token for a Data 360 request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `DATA_PLATFORM_TOKEN_PARSE_FAILED`
- The approximate time the error occurred in UTC

## DATA_QUERY_SERVICE_AUTH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `DATA_QUERY_SERVICE_AUTH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## DATA_QUERY_SERVICE_FETCH_FAILURE

Salesforce couldn't complete a data query because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `DATA_QUERY_SERVICE_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## DATA_QUERY_SERVICE_NOT_FOUND

Salesforce couldn't complete a data query because a required service couldn't find an item that the operation needs.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `DATA_QUERY_SERVICE_NOT_FOUND`
- The approximate time the error occurred in UTC

## DATA_QUERY_SERVICE_TIMEOUT

Salesforce couldn't complete a data query because a required service didn't respond in time. This issue is usually temporary.

This error occurs when:

- A required service didn't finish within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `DATA_QUERY_SERVICE_TIMEOUT`
- The approximate time the error occurred in UTC

## DATA_QUERY_SERVICE_USER_FAILURE

Salesforce couldn't complete a data query because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `DATA_QUERY_SERVICE_USER_FAILURE`
- The approximate time the error occurred in UTC

## FILES_INVALID_GROUP_OR_STORAGE

Salesforce couldn't process a file request because the storage location in the request isn't valid. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FILES_INVALID_GROUP_OR_STORAGE`
- The approximate time the error occurred in UTC

## FILES_NON_INTERNAL_CALLER_DENIED

Salesforce couldn't complete a file request because this file feature is only available to internal Salesforce services. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FILES_NON_INTERNAL_CALLER_DENIED`
- The approximate time the error occurred in UTC

## FILES_NOT_FOUND

Salesforce couldn't find the file that the request asked for. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FILES_NOT_FOUND`
- The approximate time the error occurred in UTC

## FILES_PIPE_STREAM_FAILED

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FILES_PIPE_STREAM_FAILED`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GATEWAY_TIMEOUT

The request timed out. This issue is usually temporary.

This error occurs when:

- A service that the request depends on didn't respond within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GATEWAY_TIMEOUT`
- The approximate time the error occurred in UTC

## INSUFFICIENT_ACCESS

The user or agent that sent the request doesn't have permission to perform this operation.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INSUFFICIENT_ACCESS`
- The approximate time the error occurred in UTC

## INVALID_APP_CONTEXT

Salesforce couldn't complete the request because the application context in the request isn't valid. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVALID_APP_CONTEXT`
- The approximate time the error occurred in UTC

## INVALID_CDP_ROUTING_METADATA

Salesforce couldn't route a request to Data 360 because the routing information in the request isn't valid. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVALID_CDP_ROUTING_METADATA`
- The approximate time the error occurred in UTC

## INVALID_DATA_PLATFORM_ENDPOINT

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVALID_DATA_PLATFORM_ENDPOINT`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## INVALID_METADATA_ENDPOINT_PREFIX

Salesforce couldn't complete the request because the URL path isn't in the expected format. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVALID_METADATA_ENDPOINT_PREFIX`
- The approximate time the error occurred in UTC

## INVALID_REQUEST

Salesforce couldn't process the request because a required field is missing or has an invalid value. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVALID_REQUEST`
- The approximate time the error occurred in UTC

## JOB_BUCKET_URL_INVALID

Salesforce couldn't start a job because a storage location in the request isn't in the expected format. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `JOB_BUCKET_URL_INVALID`
- The approximate time the error occurred in UTC

## JOB_CAPABILITY_INVALID

Salesforce couldn't start a job because the request asks for a capability that isn't recognized. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `JOB_CAPABILITY_INVALID`
- The approximate time the error occurred in UTC

## JOB_GROUP_CONFLICT

Salesforce couldn't start a job because the request contains conflicting output group names. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `JOB_GROUP_CONFLICT`
- The approximate time the error occurred in UTC

## JOB_INPUT_OUTPUT_SOURCE_INVALID

Salesforce couldn't start a job because the request specifies an input or output source type that isn't recognized. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `JOB_INPUT_OUTPUT_SOURCE_INVALID`
- The approximate time the error occurred in UTC

## JOB_PII_BACKEND_UNKNOWN

Salesforce couldn't start a job because the request references a personally identifiable information (PII) masking service that isn't recognized. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `JOB_PII_BACKEND_UNKNOWN`
- The approximate time the error occurred in UTC

## JOB_STATUS_PROVIDER_UNSUPPORTED

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `JOB_STATUS_PROVIDER_UNSUPPORTED`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## MEMORY_METRICS_GATEWAY_ERROR

Salesforce couldn't complete a memory evaluation because a service that it depends on is temporarily unavailable. This issue is usually temporary.

This error occurs when:

- The service that the memory evaluation depends on is temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait a moment, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MEMORY_METRICS_GATEWAY_ERROR`
- The approximate time the error occurred in UTC

## MEMORY_METRICS_POST_PROCESS_FAILURE

Salesforce couldn't process the result of a memory evaluation. This issue is usually temporary.

This error occurs when:

- The service couldn't process the evaluation result.

### How to Troubleshoot

To resolve this error:

1. Wait a moment, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MEMORY_METRICS_POST_PROCESS_FAILURE`
- The approximate time the error occurred in UTC

## MEMORY_METRICS_PROMPT_LIMIT_EXCEEDED

Salesforce couldn't run a memory evaluation because the input is larger than the supported limit. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MEMORY_METRICS_PROMPT_LIMIT_EXCEEDED`
- The approximate time the error occurred in UTC

## MEMORY_METRICS_UNSUPPORTED_METRIC

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MEMORY_METRICS_UNSUPPORTED_METRIC`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## METADATA_SERVICE_AUTH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `METADATA_SERVICE_AUTH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## METADATA_SERVICE_FETCH_FAILURE

Salesforce couldn't complete a metadata lookup because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `METADATA_SERVICE_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## METADATA_SERVICE_NOT_FOUND

Salesforce couldn't complete a metadata lookup because a required service couldn't find an item that the operation needs.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `METADATA_SERVICE_NOT_FOUND`
- The approximate time the error occurred in UTC

## METADATA_SERVICE_TIMEOUT

Salesforce couldn't complete a metadata lookup because a required service didn't respond in time. This issue is usually temporary.

This error occurs when:

- A required service didn't finish within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `METADATA_SERVICE_TIMEOUT`
- The approximate time the error occurred in UTC

## METADATA_SERVICE_USER_FAILURE

Salesforce couldn't complete a metadata lookup because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `METADATA_SERVICE_USER_FAILURE`
- The approximate time the error occurred in UTC

## METHOD_NOT_ALLOWED

Salesforce couldn't process the request because it uses a method that this operation doesn't support. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `METHOD_NOT_ALLOWED`
- The approximate time the error occurred in UTC

## MISSING_AI_SERVICE_TENANT_ID

Salesforce couldn't complete the request because an identifier for your org is missing from the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MISSING_AI_SERVICE_TENANT_ID`
- The approximate time the error occurred in UTC

## MISSING_FIELD

Salesforce couldn't process the request because a required field, header, or identifier is missing. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MISSING_FIELD`
- The approximate time the error occurred in UTC

## MISSING_PLATFORM_TENANT_ID

Salesforce couldn't complete the request because the Salesforce org identifier is missing from the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MISSING_PLATFORM_TENANT_ID`
- The approximate time the error occurred in UTC

## MODEL_CATALOG_FETCH_FAILURE

Salesforce couldn't complete a model catalog lookup because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MODEL_CATALOG_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## MODEL_CATALOG_USER_FAILURE

Salesforce couldn't complete a model catalog lookup because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MODEL_CATALOG_USER_FAILURE`
- The approximate time the error occurred in UTC

## MODEL_METADATA_PERMISSION_DENIED

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MODEL_METADATA_PERMISSION_DENIED`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## MULTIOUTCOME_VALIDATION_FAILED

Salesforce couldn't process a multi-outcome request because it didn't pass input validation.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MULTIOUTCOME_VALIDATION_FAILED`
- The approximate time the error occurred in UTC

## NOT_IMPLEMENTED

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NOT_IMPLEMENTED`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## NO_APP_CONTEXT

Salesforce couldn't complete the request because it doesn't include the required application context. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NO_APP_CONTEXT`
- The approximate time the error occurred in UTC

## PAYLOAD_TOO_LARGE

Salesforce couldn't process the request because it's larger than the supported size limit. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PAYLOAD_TOO_LARGE`
- The approximate time the error occurred in UTC

## PLATFORM_HOST_NOT_ALLOWED

Salesforce couldn't complete the request because the network policy doesn't allow the service address that the request tried to reach. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLATFORM_HOST_NOT_ALLOWED`
- The approximate time the error occurred in UTC

## PUBLIC_PROXY_CONNECT_DENIED

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PUBLIC_PROXY_CONNECT_DENIED`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## RANKING_SERVICE_AUTH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RANKING_SERVICE_AUTH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## RANKING_SERVICE_FETCH_FAILURE

Salesforce couldn't complete a ranking step because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RANKING_SERVICE_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## RANKING_SERVICE_NOT_FOUND

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RANKING_SERVICE_NOT_FOUND`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## RANKING_SERVICE_TIMEOUT

Salesforce couldn't complete a ranking step because a required service didn't respond in time. This issue is usually temporary.

This error occurs when:

- A required service didn't finish within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RANKING_SERVICE_TIMEOUT`
- The approximate time the error occurred in UTC

## RANKING_SERVICE_USER_FAILURE

Salesforce couldn't complete a ranking step because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RANKING_SERVICE_USER_FAILURE`
- The approximate time the error occurred in UTC

## RATE_LIMITED

Too many requests were sent in a short time, so Salesforce couldn't complete this one. This issue is usually temporary.

This error occurs when:

- The number of requests exceeded the limit for this operation.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RATE_LIMITED`
- The approximate time the error occurred in UTC

## RECORD_ACCESS_SERVICE_AUTH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RECORD_ACCESS_SERVICE_AUTH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## RECORD_ACCESS_SERVICE_FETCH_FAILURE

Salesforce couldn't complete a record access check because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RECORD_ACCESS_SERVICE_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## RECORD_ACCESS_SERVICE_NOT_FOUND

Salesforce couldn't complete a record access check because a required service couldn't find an item that the operation needs.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RECORD_ACCESS_SERVICE_NOT_FOUND`
- The approximate time the error occurred in UTC

## RECORD_ACCESS_SERVICE_TIMEOUT

Salesforce couldn't complete a record access check because a required service didn't respond in time. This issue is usually temporary.

This error occurs when:

- A required service didn't finish within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RECORD_ACCESS_SERVICE_TIMEOUT`
- The approximate time the error occurred in UTC

## RECORD_ACCESS_SERVICE_USER_FAILURE

Salesforce couldn't complete a record access check because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RECORD_ACCESS_SERVICE_USER_FAILURE`
- The approximate time the error occurred in UTC

## REQUEST_TIMEOUT

The request timed out. This issue is usually temporary.

This error occurs when:

- The request wasn't completed within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `REQUEST_TIMEOUT`
- The approximate time the error occurred in UTC

## RESOURCE_GONE

The item that the request asked for is no longer available. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RESOURCE_GONE`
- The approximate time the error occurred in UTC

## RESOURCE_NOT_FOUND

Salesforce couldn't find the item that the request asked for. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RESOURCE_NOT_FOUND`
- The approximate time the error occurred in UTC

## SEARCH_INDEX_SERVICE_AUTH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SEARCH_INDEX_SERVICE_AUTH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## SEARCH_INDEX_SERVICE_FETCH_FAILURE

Salesforce couldn't complete a search index lookup because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SEARCH_INDEX_SERVICE_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## SEARCH_INDEX_SERVICE_NOT_FOUND

Salesforce couldn't complete a search index lookup because a required service couldn't find an item that the operation needs.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SEARCH_INDEX_SERVICE_NOT_FOUND`
- The approximate time the error occurred in UTC

## SEARCH_INDEX_SERVICE_TIMEOUT

Salesforce couldn't complete a search index lookup because a required service didn't respond in time. This issue is usually temporary.

This error occurs when:

- A required service didn't finish within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SEARCH_INDEX_SERVICE_TIMEOUT`
- The approximate time the error occurred in UTC

## SEARCH_INDEX_SERVICE_USER_FAILURE

Salesforce couldn't complete a search index lookup because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SEARCH_INDEX_SERVICE_USER_FAILURE`
- The approximate time the error occurred in UTC

## SERVICE_UNAVAILABLE

The AI Gateway is temporarily unavailable, so Salesforce couldn't accept the request. This issue is usually temporary.

This error occurs when:

- The service is temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SERVICE_UNAVAILABLE`
- The approximate time the error occurred in UTC

## TASK_NOT_FOUND

Salesforce couldn't find the task that the request asked for. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TASK_NOT_FOUND`
- The approximate time the error occurred in UTC

## TASK_OUTPUT_MISSING

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TASK_OUTPUT_MISSING`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## TASK_PROVIDER_NOT_FOUND

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TASK_PROVIDER_NOT_FOUND`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## TEXT_GENERATION_SERVICE_AUTH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEXT_GENERATION_SERVICE_AUTH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## TEXT_GENERATION_SERVICE_FETCH_FAILURE

Salesforce couldn't complete text generation because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEXT_GENERATION_SERVICE_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## TEXT_GENERATION_SERVICE_NOT_FOUND

Salesforce couldn't complete text generation because a required service couldn't find an item that the operation needs.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEXT_GENERATION_SERVICE_NOT_FOUND`
- The approximate time the error occurred in UTC

## TEXT_GENERATION_SERVICE_TIMEOUT

Salesforce couldn't complete text generation because a required service didn't respond in time. This issue is usually temporary.

This error occurs when:

- A required service didn't finish within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEXT_GENERATION_SERVICE_TIMEOUT`
- The approximate time the error occurred in UTC

## TEXT_GENERATION_SERVICE_USER_FAILURE

Salesforce couldn't complete text generation because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEXT_GENERATION_SERVICE_USER_FAILURE`
- The approximate time the error occurred in UTC

## TRUST_CLAIMS_POSITIONS_MISMATCH

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TRUST_CLAIMS_POSITIONS_MISMATCH`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## TRUST_GATEWAY_ERROR

Salesforce couldn't complete a Trust Layer check because the language model service didn't respond. This issue is usually temporary.

This error occurs when:

- A content safety service couldn't complete the evaluation.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TRUST_GATEWAY_ERROR`
- The approximate time the error occurred in UTC

## TRUST_INPUT_PROMPT_EMPTY

Salesforce couldn't complete a Trust Layer check because the input text is empty. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TRUST_INPUT_PROMPT_EMPTY`
- The approximate time the error occurred in UTC

## TRUST_POST_PROCESS_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TRUST_POST_PROCESS_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## TRUST_PROMPT_LIMIT_EXCEEDED

Salesforce couldn't generate citations because the input is larger than the supported limit. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TRUST_PROMPT_LIMIT_EXCEEDED`
- The approximate time the error occurred in UTC

## TRUST_REFERENCE_INCOMPLETE

Salesforce couldn't generate citations because the references in the request are incomplete. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TRUST_REFERENCE_INCOMPLETE`
- The approximate time the error occurred in UTC

## UNAUTHORIZED

The request didn't include valid authentication credentials, so Salesforce couldn't verify the identity of the caller.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNAUTHORIZED`
- The approximate time the error occurred in UTC

## UNPROCESSABLE_ENTITY

Salesforce couldn't process the request because it contains values that the operation can't process. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNPROCESSABLE_ENTITY`
- The approximate time the error occurred in UTC

## UNSUPPORTED_AUTH

Salesforce couldn't complete the request because the authentication type in the request isn't supported. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNSUPPORTED_AUTH`
- The approximate time the error occurred in UTC

## UNSUPPORTED_MODEL_FEATURES

Salesforce couldn't complete the request because it asks for model features that this type of request doesn't support. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNSUPPORTED_MODEL_FEATURES`
- The approximate time the error occurred in UTC

## UNSUPPORTED_PROVIDER

Salesforce couldn't complete the request because the provider in the request isn't supported. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNSUPPORTED_PROVIDER`
- The approximate time the error occurred in UTC

## UPSTREAM_APPLICATION_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UPSTREAM_APPLICATION_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## UPSTREAM_NON_JSON_RESPONSE

A service that the request depends on returned a response in an unexpected format. This issue is usually temporary.

This error occurs when:

- A service that the request depends on returned a response in an unexpected format.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UPSTREAM_NON_JSON_RESPONSE`
- The approximate time the error occurred in UTC

## UPSTREAM_UNAVAILABLE

A service that the request depends on is temporarily unavailable. This issue is usually temporary.

This error occurs when:

- A service that the request depends on is temporarily unavailable.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UPSTREAM_UNAVAILABLE`
- The approximate time the error occurred in UTC

## USER_ID_MISMATCH

Salesforce couldn't complete the request because the user identifier in the request doesn't match the authenticated user. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `USER_ID_MISMATCH`
- The approximate time the error occurred in UTC

## WEB_DATA_SERVICE_AUTH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `WEB_DATA_SERVICE_AUTH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## WEB_DATA_SERVICE_FETCH_FAILURE

Salesforce couldn't complete a web data lookup because a required service returned an error. This issue is usually temporary.

This error occurs when:

- A required service couldn't complete the operation because of a service or connection issue.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `WEB_DATA_SERVICE_FETCH_FAILURE`
- The approximate time the error occurred in UTC

## WEB_DATA_SERVICE_NOT_FOUND

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `WEB_DATA_SERVICE_NOT_FOUND`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## WEB_DATA_SERVICE_TIMEOUT

Salesforce couldn't complete a web data lookup because a required service didn't respond in time. This issue is usually temporary.

This error occurs when:

- A required service didn't finish within the allowed time.

### How to Troubleshoot

To resolve this error:

1. Wait 5 seconds, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `WEB_DATA_SERVICE_TIMEOUT`
- The approximate time the error occurred in UTC

## WEB_DATA_SERVICE_USER_FAILURE

Salesforce couldn't complete a web data lookup because a required service rejected the input in the request. Salesforce builds this request, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `WEB_DATA_SERVICE_USER_FAILURE`
- The approximate time the error occurred in UTC

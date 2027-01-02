---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90fab69f8737e5baa78d4b6a1e4ed65a3229c14f82c6cc11ac6b5fa4d69cbbaf
title: Agentforce Testing Center Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-sf-eval.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-sf-eval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be02efd532806af036c0bfade2d8cf0c74aca1b6132e6175aee667fe8e0e455b
products:
  - Agentforce
---
# Agentforce Testing Center Errors

Agentforce Testing Center runs your agent tests and calculates the metrics that score the results. The errors in this reference come from that metric calculation step. Because Agentforce builds the request from your test definition, these errors indicate an issue on the Salesforce side and not a problem with your test setup.

## SFEVAL_INVALID_FORMAT

Agentforce couldn't calculate metrics for your test because the request didn't match the format the service expects. Your test results aren't available. Agentforce builds this request, so this error isn't caused by your test setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SFEVAL_INVALID_FORMAT`
- The approximate time the error occurred in UTC

## SFEVAL_INVALID_METRIC

Agentforce couldn't calculate a metric for your test, so your test results aren't available. Agentforce builds this request, so this error isn't caused by your test setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SFEVAL_INVALID_METRIC`
- The approximate time the error occurred in UTC

## SFEVAL_INVALID_REQUEST

Agentforce couldn't calculate metrics for your test because the request was missing required information or contained a value that isn't allowed. Your test results aren't available. Agentforce builds this request, so this error isn't caused by your test setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SFEVAL_INVALID_REQUEST`
- The approximate time the error occurred in UTC

## SFEVAL_METRIC_COMPUTATION_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SFEVAL_METRIC_COMPUTATION_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## SFEVAL_METRIC_NOT_FOUND

Agentforce couldn't calculate a metric for your test, so your test results aren't available. Agentforce builds this request, so this error isn't caused by your test setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SFEVAL_METRIC_NOT_FOUND`
- The approximate time the error occurred in UTC

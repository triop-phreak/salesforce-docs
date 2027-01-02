---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 465366df06c0c86dd1c55b50651d559120b0457eb0265520e75cf7b21762aa44
title: General Agentforce Service Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-common.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-common.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91f7e649973c22f902d3bcea6587a42fa25b1d5b4f2c06bf352b226ec1201ebb
products:
  - Agentforce
---
# General Agentforce Service Errors

These error codes can be returned by any Agentforce service. They represent platform-level conditions that apply across services, such as rate limiting, temporary unavailability, and unexpected system failures.

## BAD_GATEWAY

A service Agentforce depends on returned an invalid response while processing your request, so it didn't complete. This is usually temporary and clears on its own.

This error occurs when:

- A service Agentforce depends on briefly restarted or became unavailable.
- A temporary network issue occurred between the service and one of its dependencies.
- A short-lived spike caused a connected service to respond incorrectly.

### How to Troubleshoot

To resolve this error:

1. Wait at least 5 seconds, then try again.
2. If the error persists, wait a few minutes before trying again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BAD_GATEWAY`
- What you were trying to do when the error occurred

## BAD_REQUEST

The request was malformed or contained invalid parameters, so the service couldn't process it.

This error occurs when:

- A required field or parameter was missing from the request.
- A parameter had the wrong type, format, or an out-of-range value.
- The request body didn't match the expected format or schema.

### How to Troubleshoot

To resolve this error:

1. Review the request and confirm every required field is present.
2. Check that each parameter value uses the correct type and format.
3. Correct the request before resubmitting it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BAD_REQUEST`
- What you were trying to do when the error occurred

## CONFLICT

Your request couldn't be completed because it conflicts with an existing record or a change that happened at the same time.

This error occurs when:

- A record with the same unique key already exists.
- The record was changed by someone else after you read it.
- Your change would violate a uniqueness or business rule.

### How to Troubleshoot

To resolve this error:

1. Look up the current state of the record.
2. Update your change to match the current record, resolving any duplicates or conflicting edits.
3. Submit the corrected request.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CONFLICT`
- What you were trying to do when the error occurred

## FORBIDDEN

You're authenticated but don't have permission to perform this operation.

This error occurs when:

- Your user or integration lacks the permission set required for this operation.
- The feature or object you're accessing isn't enabled for your org.
- Access is restricted by a sharing rule or visibility setting.

### How to Troubleshoot

To resolve this error:

1. Confirm which permission or feature the operation requires.
2. Grant the required access or ask your Salesforce admin to do so.
3. Try the request again once the access is in place.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FORBIDDEN`
- What you were trying to do when the error occurred

## INTERNAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INTERNAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## NOT_FOUND

The record or item you requested doesn't exist or isn't visible to you.

This error occurs when:

- The ID in your request doesn't match an existing record.
- The record was deleted after you obtained its ID.
- The record exists but isn't accessible to your user.

### How to Troubleshoot

To resolve this error:

1. Verify the ID in your request is correct.
2. Confirm the record still exists and hasn't been deleted.
3. Confirm the record is accessible to your user.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NOT_FOUND`
- What you were trying to do when the error occurred

## NOT_IMPLEMENTED

The capability or feature you requested isn't supported by this service.

This error occurs when:

- The request asked for a feature or operation this service doesn't support.
- A request parameter (such as a model name) uses a value this service doesn't recognize.
- An optional capability isn't enabled in your org.

### How to Troubleshoot

To resolve this error:

1. Check the documentation for supported capabilities and operations, and confirm your request matches one of them.
2. Review the parameters in your request and correct any unsupported values.
3. If the capability is optional, check that it's enabled in your org's Setup.
4. If the capability you need isn't available in this service, use a different service or operation that supports it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NOT_IMPLEMENTED`
- What you were trying to do when the error occurred

## RATE_LIMIT_EXCEEDED

You've sent more requests than the service allows in the current time window, so this request was rejected. The limit resets shortly.

This error occurs when:

- A burst of requests was sent in a short period.
- Multiple clients sharing the same credentials are sending requests at the same time.

### How to Troubleshoot

To resolve this error:

1. Wait at least 10 seconds, then try again.
2. If the error recurs, wait longer before each subsequent attempt.
3. If your workload regularly hits this limit, reduce your request rate or batch work into fewer, larger requests.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RATE_LIMIT_EXCEEDED`
- The approximate request rate you were sending when the error occurred

## SERVICE_TEMPORARILY_UNAVAILABLE

The service is temporarily unavailable, so your request wasn't processed. This usually resolves on its own.

This error occurs when:

- The service or a platform dependency it relies on is briefly unavailable.
- A spike in traffic temporarily exceeded the service's capacity.

### How to Troubleshoot

To resolve this error:

1. Wait at least 5 seconds, then try again once.
2. If the error persists, wait a few minutes before trying again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SERVICE_TEMPORARILY_UNAVAILABLE`
- What you were trying to do when the error occurred

## UNAUTHORIZED

The request didn't include valid authentication credentials, so the service couldn't verify your identity.

This error occurs when:

- The access token was missing from the request.
- The access token has expired.
- The access token was malformed or wasn't issued for this service.

### How to Troubleshoot

To resolve this error:

1. Confirm that an authentication token is included with the request.
2. If the current token has expired, obtain a fresh one.
3. Send the request again with valid credentials.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNAUTHORIZED`
- What you were trying to do when the error occurred

## UNPROCESSABLE_ENTITY

Your request was structured correctly but contained values that failed a validation or business rule, so it couldn't be processed.

This error occurs when:

- A field value is valid on its own but isn't allowed in this situation.
- A combination of fields violated a business or validation rule.
- A record you referenced isn't in a state that allows this operation.

### How to Troubleshoot

To resolve this error:

1. Review the error details and identify which value or rule was rejected.
2. Correct the invalid content so it satisfies the documented validation and business rules.
3. Send the corrected request.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNPROCESSABLE_ENTITY`
- What you were trying to do when the error occurred

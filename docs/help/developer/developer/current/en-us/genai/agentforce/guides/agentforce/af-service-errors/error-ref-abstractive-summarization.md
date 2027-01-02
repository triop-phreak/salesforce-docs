---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20721b21ca380801fff872281dded7049c1cc07ea41fe91c059194ad301326e4
title: Summarization Action Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-abstractive-summarization.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-abstractive-summarization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ade1d4679a9519cc5758b3eb726e33807da3e7fff693818810b7a8dbca50e48
products:
  - Agentforce
---
# Summarization Action Errors

Summarization actions generate summaries of text in Agentforce Builder. They map your input fields to the action, prepare the text, and read the model's response into a summary. Some errors come from how the action is configured, such as an empty field or a missing slot mapping. Others indicate that the model returned an empty or unreadable response, or that Agentforce couldn't prepare the request or return the summary. For errors from the model call itself, see [AI Enrichment Realtime Service Errors](https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-ai-enrichment-realtime.md).

## EMPTY_SLOT_VALUE

One of the input fields that the summarization action depends on was empty, so the action couldn't generate a summary. The field is mapped to the action, but it had no value when the action ran.

This error occurs when:

- A mapped field was left blank.
- An earlier step returned an empty value for the field.
- The field name in the request didn't match the mapped field, so it resolved to empty.

### How to Troubleshoot

To resolve this error:

1. Open the field named in the error and give it a value.
2. If the value comes from an earlier step or a connected data source, confirm that the source produced content for this field.
3. Try the action again once the field has a value.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `EMPTY_SLOT_VALUE`
- The name of the field that the error response names

## INPUT_DATA_EMPTY

Your summarization request didn't include any text to summarize, so the action can't generate a summary. The service needs text before it can continue.

This error occurs when:

- The input field was blank or contained only whitespace.
- An earlier step produced an empty result that was then passed to summarization.
- The calling action didn't populate the field that holds the content to summarize.

### How to Troubleshoot

To resolve this error:

1. Provide the text to summarize, then send the request again.
2. If the text comes from an earlier step, confirm that the step produced the expected content before summarization runs.
3. If empty inputs are expected in your flow, add a check that skips summarization when there's nothing to summarize.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INPUT_DATA_EMPTY`

## INVALID_JSON_FORMAT

Agentforce couldn't read the request for the summarization action, so the action couldn't generate a summary. The platform builds this request from a fixed set of inputs, so this error isn't caused by your setup in Agentforce Builder.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVALID_JSON_FORMAT`
- The approximate time the error occurred in UTC

## LLM_RESPONSE_EMPTY

The summarization model returned an empty response, so no summary was generated. This is usually a temporary issue, and the same request often succeeds when you try again.

This error occurs when:

- A temporary issue on the model service caused it to return nothing.
- The model was briefly overloaded when your request arrived.
- A short-lived network interruption cut off the response.

### How to Troubleshoot

To resolve this error:

1. Wait a few seconds, then try again.
2. If the error keeps happening for the same input, note the trace ID.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `LLM_RESPONSE_EMPTY`
- Whether the error happens every time for the same input

## LLM_RESPONSE_PARSE_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `LLM_RESPONSE_PARSE_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## MISSING_DEPENDENCY

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MISSING_DEPENDENCY`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## MISSING_PREPROCESSOR_PARAMS

The summarization action couldn't prepare your input because the configuration it needs wasn't available, so it couldn't generate a summary. Agentforce supplies this configuration, so this error isn't caused by your setup in Agentforce Builder.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MISSING_PREPROCESSOR_PARAMS`
- The approximate time the error occurred in UTC

## MISSING_REQUIRED_FIELD

A field that the summarization action requires wasn't provided, so the action couldn't continue. The error response names the missing field.

This error occurs when:

- The required field was left empty in the action's configuration.
- The field was populated from another step or data source that didn't provide a value.

### How to Troubleshoot

To resolve this error:

1. Open the field named in the error and give it a value.
2. If the value comes from an earlier step or a connected data source, confirm that the source provides the field before the summarization action runs.
3. Try the action again once the field has a value.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MISSING_REQUIRED_FIELD`
- The name of the field that the error response names

## MISSING_SLOT_MAPPING

The summarization action doesn't know which of your input fields to read, so it can't generate a summary. Your request didn't include a mapping from your input fields to the values the summary needs.

This error occurs when:

- The field-to-slot mapping wasn't configured on the summarization action.
- The mapping was cleared or left empty during setup.
- The request was sent without the mapping that the action normally supplies.

### How to Troubleshoot

To resolve this error:

1. Open the summarization action and define how each input field maps to a summarization slot.
2. Make sure at least one mapping is present, then save the action and try again.
3. If you're calling the service directly, include the slot mapping in your request.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MISSING_SLOT_MAPPING`

## RESULT_SERIALIZATION_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RESULT_SERIALIZATION_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## SCHEMA_VALIDATION_FAILED

The summarization action couldn't continue because the request didn't match the format the service expects, so no summary was generated. The platform builds this request from a fixed set of inputs, so this error isn't caused by your setup in Agentforce Builder.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SCHEMA_VALIDATION_FAILED`
- The approximate time the error occurred in UTC

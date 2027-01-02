---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4054ac3a2414e06f70c76128664829cb00d89095e29e2a480c6a59f20fdc1bf6
title: AI Enrichment Realtime Service Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-ai-enrichment-realtime.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-ai-enrichment-realtime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 747697df3706ce4f816cc799b8714d1a76ba39043ef26dd295130289d61b5353
products:
  - Agentforce
---
# AI Enrichment Realtime Service Errors

The AI Enrichment Realtime service runs the model that generates summaries of text. These errors come from the model call itself, not from the summarization actions you configure in Agentforce Builder. For errors from those actions, see [Summarization Action Errors](https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-abstractive-summarization.md). They typically indicate that the text to summarize was empty or too long, or that the model was temporarily unavailable or couldn't generate a response.

## AIER_INFERENCE_ENGINE_ERROR

The summarization model ran into an error while generating the summary, so your request didn't complete and no summary was returned. This is usually a temporary issue, and the same request often succeeds when you try again.

This error occurs when:

- A short spike in traffic or resource pressure affected the model.
- A brief network or runtime issue interrupted text generation.
- A short-lived backend issue occurred and had already recovered by the time you tried again.

### How to Troubleshoot

To resolve this error:

1. Wait a few seconds, then try again.
2. If the error continues, note when it started and whether it happens every time or only sometimes.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AIER_INFERENCE_ENGINE_ERROR`
- The approximate time the failures started and whether they're intermittent or constant

## AIER_MODEL_NOT_AVAILABLE

The summarization model isn't reachable or hasn't finished loading, so the service can't generate summaries right now. This typically happens shortly after the service starts, restarts, or scales up. It usually resolves on its own, so wait a moment and try again.

This error occurs when:

- The service recently started or scaled up, and the model hasn't finished loading.
- The connection between the service and the model briefly dropped.
- A short-lived availability issue occurred and has already started to recover.

### How to Troubleshoot

To resolve this error:

1. Wait a few seconds, then try again.
2. If the error continues for more than a few minutes, note when it started and whether it happens every time or only sometimes.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AIER_MODEL_NOT_AVAILABLE`
- The approximate time the failures started and whether they're intermittent or constant

## AIER_SUMMARIZATION_INPUT_EMPTY

Your summarization request was rejected because the `input_text` field was empty or contained only whitespace. The service needs text to summarize, so it can't generate a summary until the field has content.

This error occurs when:

- The `input_text` field was an empty string.
- The `input_text` field contained only whitespace, such as spaces, tabs, or new lines.
- An earlier step trimmed or filtered the text down to nothing before the request was sent.

### How to Troubleshoot

To resolve this error:

1. Confirm that `input_text` contains the text you want summarized.
2. Check whether a preprocessing step, such as HTML stripping or template substitution, is removing all of the content before the request is sent.
3. Send the request again with text in `input_text`.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AIER_SUMMARIZATION_INPUT_EMPTY`

## AIER_SUMMARIZATION_INPUT_TOO_LONG

Your summarization request was rejected because the `input_text` field is longer than the service supports. The service splits long text into chunks, and it can't process a request that needs more chunks than the limit allows. You can't get a summary until you shorten the text.

This error occurs when:

- The text is much longer than the service handles in one request.
- Multiple documents or transcripts were combined into one `input_text` value.
- A long source document was sent without being trimmed to the relevant section.

### How to Troubleshoot

To resolve this error:

1. Shorten `input_text` to the section you need summarized, or split it into smaller pieces and send each piece as a separate request.
2. If your content is regularly longer than the limit, combine the summaries of each piece yourself instead of sending one large request.
3. If this error blocks a use case that you can't split, contact Salesforce Customer Support.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AIER_SUMMARIZATION_INPUT_TOO_LONG`
- The approximate size of the text you submitted, as a character count

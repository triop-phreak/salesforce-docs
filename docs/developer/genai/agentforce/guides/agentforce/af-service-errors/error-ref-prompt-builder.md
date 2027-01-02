---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84932cb503c68e16def9de1337d855d1b5022f90f9519dcd4d4400c52fe0d9af
title: Prompt Builder Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-prompt-builder.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-prompt-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c74a5c5876613ee393c5bfb2b424967e42cdcd62a32d528364731acc378c163
products:
  - Agentforce
---
# Prompt Builder Errors

Prompt Builder resolves prompt templates by filling in their merge fields, inputs, and record data, and then generates a response. Errors typically indicate that a template, version, field, or input couldn't be found or resolved, that a formula or query needs correction, or that Agentforce hit a temporary or unexpected failure.

## APPLICATION_NAME_INVALID

Prompt Builder couldn't resolve your prompt template because the application that sent the request isn't supported for prompt template resolution. The prompt template didn't run.

This error occurs when:

- The application name is misspelled or in an unexpected format.
- The calling application isn't registered for prompt template resolution.
- The request didn't include an application name.

### How to Troubleshoot

To resolve this error:

1. Check that the application name matches a supported application.
2. Check that the calling application is enabled to resolve prompt templates.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `APPLICATION_NAME_INVALID`
- The application name you used, if known

## DATA_PROVIDER_INVALID

A data provider on your prompt template is invalid, so Prompt Builder couldn't resolve the prompt template.

This error occurs when:

- The data provider named in the prompt template doesn't exist or isn't registered.
- The data provider configuration is incomplete or incorrect.
- You don't have access to the data provider.

### How to Troubleshoot

To resolve this error:

1. Find the data provider that the prompt template references, and check that it exists and is configured.
2. Check that you have permission to use the data provider.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `DATA_PROVIDER_INVALID`
- The prompt template identifier, if known

## EMPTY_PROMPT_TEXT

Your prompt template resolved to empty text, so Prompt Builder has nothing to use to generate a response.

This error occurs when:

- Every merge field and input resolves to an empty value.
- The prompt template body contains only placeholders that produce no text.
- All conditional sections produce no text for this request.

### How to Troubleshoot

To resolve this error:

1. Review the merge fields, and check that your inputs produce values for this record.
2. Check that the prompt template contains static text or fields that populate.
3. Check that the conditional sections produce text for this request.
4. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `EMPTY_PROMPT_TEXT`
- The prompt template identifier, if known

## FORMULA_EVALUATION_FAILURE

Prompt Builder couldn't evaluate a formula in your prompt template, so it couldn't resolve the prompt.

This error occurs when:

- The formula references a field that doesn't exist or isn't accessible.
- The formula contains a syntax error.
- A function in the formula receives an unexpected value or type.

### How to Troubleshoot

To resolve this error:

1. Open the prompt template, and check the formula for syntax errors or invalid references.
2. Check that every field the formula uses exists and is accessible for this record.
3. Check that the values passed to formula functions match the expected types.
4. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FORMULA_EVALUATION_FAILURE`
- The prompt template identifier, if known

## GENERATION_VALIDATION_FAILURE

The response that Prompt Builder generated didn't pass a validation check, so the response isn't available.

This error occurs when:

- The generated response doesn't satisfy a validation rule configured for the prompt template.
- A required guardrail or policy check rejects the response.
- The resolved prompt text violates a text constraint.

### How to Troubleshoot

To resolve this error:

1. Check the validation and guardrail settings configured for the prompt template.
2. Check that the resolved text meets the prompt template's constraints.
3. If a rule is too strict, update the prompt template configuration.
4. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GENERATION_VALIDATION_FAILURE`
- The prompt template identifier, if known

## INPUT_RESOLUTION_FAILURE

Prompt Builder couldn't resolve one of your prompt template inputs, so it couldn't resolve the prompt.

This error occurs when:

- A required input isn't provided in the request.
- An input value has a type that the prompt template doesn't accept.
- An input references a record or field that can't be read.

### How to Troubleshoot

To resolve this error:

1. Review each input that the prompt template requires, and check that it's present in the request.
2. Check that each input value matches the type that the prompt template expects.
3. Check that any records or fields referenced by inputs are accessible.
4. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INPUT_RESOLUTION_FAILURE`
- The prompt template identifier, if known

## INTERNAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INTERNAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## LIGHTNING_TYPE_INPUT_INVALID

An input to your prompt template doesn't match the Lightning type that the template expects, so Prompt Builder couldn't resolve the prompt.

This error occurs when:

- An input value has a different type than the Lightning type declared by the prompt template.
- A record input references an object type that the prompt template doesn't expect.
- The input structure doesn't match the input definition declared by the prompt template.

### How to Troubleshoot

To resolve this error:

1. Review each input value, and check that it matches the Lightning type that the prompt template declares.
2. Check that record inputs reference the object type that the prompt template expects.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `LIGHTNING_TYPE_INPUT_INVALID`
- The prompt template identifier, if known

## MODEL_OVERRIDE_RESOLUTION_FAILURE

Prompt Builder couldn't resolve the model override you specified, so it couldn't run the prompt.

This error occurs when:

- The model override name is unknown or misspelled.
- The override references an AI model that isn't available in this org.
- You don't have access to the specified AI model.

### How to Troubleshoot

To resolve this error:

1. Check that the model override matches the identifier of an available AI model.
2. Check that the AI model is enabled for this org.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MODEL_OVERRIDE_RESOLUTION_FAILURE`
- The AI model you requested, if known

## NOT_FOUND

Prompt Builder couldn't find the prompt template information it needs to resolve your prompt.

This error occurs when:

- The prompt template or a related record referenced during resolution doesn't exist in this org.
- The prompt template identifier in the request doesn't match any prompt template.
- The request is sent to a different org than the one where the prompt template exists.

### How to Troubleshoot

To resolve this error:

1. Find the prompt template in Prompt Builder, and copy its current identifier.
2. Check that the prompt template and its related records exist in the target org.
3. Try again with the correct identifier.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NOT_FOUND`
- The prompt template identifier, if known

## OUTPUT_LANGUAGE_RESOLUTION_FAILURE

Your prompt template doesn't support the output language that was requested, so Prompt Builder couldn't generate a response.

This error occurs when:

- The requested output language isn't enabled for the prompt template.
- The language code in the request is invalid.
- The prompt template doesn't define support for the requested language.

### How to Troubleshoot

To resolve this error:

1. Check that the prompt template supports the requested output language and that the language code in the request is valid.
2. If the prompt template should support the language, add it to the template's output language configuration.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `OUTPUT_LANGUAGE_RESOLUTION_FAILURE`
- The language you requested, if known

## OUTPUT_PARSING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `OUTPUT_PARSING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## OUTPUT_SCHEMA_PARSE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `OUTPUT_SCHEMA_PARSE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## PERMISSION_DENIED

Prompt Builder couldn't render your prompt template because the template uses something that the template security rules don't allow.

This error occurs when:

- The prompt template uses a construct or expression that the template security rules don't allow.
- The prompt template attempts an operation that isn't permitted during rendering.

### How to Troubleshoot

To resolve this error:

1. If the error message includes a cause, review it.
2. Open the prompt template in Prompt Builder, and remove the construct that isn't allowed.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PERMISSION_DENIED`
- The prompt template identifier, if known

## PILOT_RECORDS_UNSUPPORTED

This prompt template is no longer supported, so Prompt Builder can't resolve it.

This error occurs when:

- The prompt template was created during a pilot that has since ended.
- The prompt template relies on a record type or feature that was removed after the pilot.

### How to Troubleshoot

To resolve this error:

1. Rebuild the prompt template using a currently supported type in Prompt Builder.
2. Update any automation that references the retired prompt template so that it uses the replacement.
3. Check the Prompt Builder documentation for the supported alternative.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PILOT_RECORDS_UNSUPPORTED`
- The prompt template identifier, if known

## RESOLUTION_RUNTIME_VALUE_INVALID

A value that Prompt Builder received when the prompt ran is invalid, so it couldn't resolve your prompt template.

This error occurs when:

- An input value has an unexpected type or format.
- A resolved value falls outside the range that the prompt template accepts.
- A required value is missing or empty.

### How to Troubleshoot

To resolve this error:

1. Review the values supplied when the prompt runs, and check that they match the types and formats that the prompt template expects.
2. Check that every required value is provided.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RESOLUTION_RUNTIME_VALUE_INVALID`
- The prompt template identifier, if known

## SERVICE_UNAVAILABLE

Prompt Builder is temporarily unavailable, so it can't resolve your prompt right now. The issue is usually temporary, and Prompt Builder accepts new requests again shortly.

This error occurs when:

- Prompt Builder is briefly pausing requests to protect a dependency that's under load or failing.
- Prompt Builder is recovering from a short-lived spike or fault.

### How to Troubleshoot

To resolve this error:

1. Wait at least 5 seconds.
2. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SERVICE_UNAVAILABLE`

## TEMPLATE_DELETED

The prompt template you requested doesn't exist in this org, so Prompt Builder couldn't resolve it.

This error occurs when:

- The prompt template was deleted after the reference to it was created.
- Automation still references a prompt template that no longer exists.
- The request uses an outdated prompt template identifier.

### How to Troubleshoot

To resolve this error:

1. Find the prompt template in Prompt Builder, and copy its current identifier.
2. Point the request or automation at an existing prompt template.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEMPLATE_DELETED`

## TEMPLATE_FIELD_INVALID

A field on your prompt template is invalid, so Prompt Builder couldn't resolve the prompt.

This error occurs when:

- The prompt template references a field that doesn't exist or was removed.
- You don't have access to the referenced field.
- The field type is incompatible with how the prompt template uses it.

### How to Troubleshoot

To resolve this error:

1. Check that every field the prompt template merges or reads exists.
2. Check that you have access to the referenced fields.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEMPLATE_FIELD_INVALID`
- The prompt template identifier, if known

## TEMPLATE_FIELD_MISSING

Your prompt template or a related record is missing a required field value, so Prompt Builder returned only a partial result.

This error occurs when:

- A merge field references a record field that has no value.
- A related record is missing data that the prompt template depends on.
- A required input parameter isn't provided in the request.

### How to Troubleshoot

To resolve this error:

1. Review the record fields that the prompt template merges, and check that they're populated.
2. Check that the related records the prompt template reads from contain the expected values.
3. Add any missing required input parameters to the request.
4. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEMPLATE_FIELD_MISSING`
- The prompt template identifier, if known

## TEMPLATE_NOT_FOUND

The prompt template you requested doesn't exist in this org, so Prompt Builder couldn't resolve it.

This error occurs when:

- The prompt template identifier in the request doesn't match any prompt template in this org.
- The prompt template was deleted or isn't available in this org.
- You don't have access to the prompt template.
- The request is sent to a different org than the one where the prompt template exists.

### How to Troubleshoot

To resolve this error:

1. Find the prompt template in Prompt Builder, and copy its current identifier.
2. Check that the prompt template exists in the target org.
3. Try again with the correct identifier.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEMPLATE_NOT_FOUND`

## TEMPLATE_NO_ACTIVE_VERSION

Your prompt template has no active version, so Prompt Builder can't run it.

This error occurs when:

- The prompt template was created or edited but never activated.
- The previously active version was deactivated.
- The request targets a version that's still in draft.

### How to Troubleshoot

To resolve this error:

1. Open the prompt template in Prompt Builder, and activate the version you want to use.
2. Check that the request points at the prompt template you want to run.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEMPLATE_NO_ACTIVE_VERSION`
- The prompt template identifier, if known

## TEMPLATE_QUERY_INVALID

A query in your prompt template is invalid, so Prompt Builder couldn't resolve the prompt.

This error occurs when:

- The query references an object or field that doesn't exist or isn't accessible.
- The query contains a syntax error.
- The query returns a result that the prompt template doesn't expect.

### How to Troubleshoot

To resolve this error:

1. Open the prompt template, and check the query for syntax errors or invalid references.
2. Check that you have access to every object and field the query uses.
3. Run the query on its own to check that it returns the expected results.
4. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEMPLATE_QUERY_INVALID`
- The prompt template identifier, if known

## TEMPLATE_VERSION_INVALID

Prompt Builder couldn't find an active version of your prompt template, so it couldn't resolve the prompt.

This error occurs when:

- The prompt template has no active version.
- The requested version identifier doesn't exist.
- The targeted version is in draft and hasn't been activated.

### How to Troubleshoot

To resolve this error:

1. Open the prompt template in Prompt Builder, and activate the version you want to use.
2. Check that the version identifier in the request exists.
3. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TEMPLATE_VERSION_INVALID`
- The prompt template identifier, if known

## TIMEOUT

Prompt Builder stopped rendering your prompt template because it took too long to complete, so the prompt didn't run. This can happen when a prompt template is complex. It can also happen because of an unexpected system timeout.

This error occurs when:

- The prompt template contains an expression or loop that takes a long time to evaluate.
- The prompt template resolves a large amount of data during rendering.
- An unexpected system timeout occurs, even though the prompt template isn't complex.

### How to Troubleshoot

To resolve this error:

1. If the error message includes a cause, review it.
2. Open the prompt template in Prompt Builder, and simplify any expensive expressions or reduce the data resolved during rendering.
3. Try again. If the same prompt template times out after you simplify it, the cause might be an unexpected system timeout.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `TIMEOUT`
- The prompt template identifier, if known

## UNDEFINED_RESOLUTION_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UNDEFINED_RESOLUTION_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## UPSTREAM_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UPSTREAM_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## VALIDATION_ERROR

Prompt Builder couldn't resolve your prompt because a template input failed validation, so the prompt didn't run.

This error occurs when:

- The prompt template contains a syntax error.
- The prompt template renders with values that don't satisfy its requirements.
- A required template identifier or input is missing from the request.

### How to Troubleshoot

To resolve this error:

1. If the error message includes a cause, review it.
2. Open the prompt template in Prompt Builder, and correct the reported issue.
3. Check that all required inputs and identifiers are supplied.
4. Try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `VALIDATION_ERROR`
- The prompt template identifier, if known

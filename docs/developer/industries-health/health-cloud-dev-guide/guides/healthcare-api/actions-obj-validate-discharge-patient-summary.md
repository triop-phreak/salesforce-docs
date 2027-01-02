---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a6ca5389d155858dbb6fd2cfb0e67c649aa7bb34d0d6d720a6974fc590b833b
title: Validate Post-Discharge Patient Summary Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-validate-discharge-patient-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-validate-discharge-patient-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02a7d34be46c851fd3c488eb73021617458abfe6ceef01479fc8b7672b993c91
products:
  - Health
---

# Validate Post-Discharge Patient Summary Action

Checks whether the result from the Generate Post-Discharge Summary prompt template is in the required format, including a summary, lists of medications and appointments, and a confidence score from 0 to 1. Returns the cleaned summary and confidence score.

This action is available in Health Cloud. You must have Health Cloud enabled to use this action.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/validateDischargePatientSum`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`promptResponse`|String|Required.<br/>The summarized discharge document response from the Generate Post-Discharge Summary prompt template. Can include a Markdown code fence and multi-line HTML, which are handled during validation.|

The `promptResponse` value is a string that contains a JSON object with `summary`, `medications`, `appointments`, and `confidenceScore`.

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isValidPromptResponse`|Boolean|A Boolean value that indicates whether the summarized discharge document prompt response is a valid JSON object containing a non-blank summary, lists of medications and appointments, and a confidence score between 0 and 1 (`true`) or not (`false`). If `false`, `errorMessage` describes why the response is invalid.|
|`validatedPayload`|String|A JSON string that includes the validated summary, medications, appointments, and confidence score, with the cleaned summary. Returned only when `isValidPromptResponse` is `true`.|
|`summaryHtml`|String|The cleaned HTML summary. Returned only when `isValidPromptResponse` is `true`.|
|`errorMessage`|String|The error message that indicates why the summarized discharge document prompt response isn't valid. Returned only when `isValidPromptResponse` is `false`.|
|`confidenceScore`|Double|A number from 0 to 1 that indicates how confident the model is that its entire output is accurate. Returned only when `isValidPromptResponse` is `true`.|
|`isDocumentDeletionEnabled`|Boolean|A Boolean value that indicates whether the Content Document Auto-Deletion setting is turned on (`true`) or not (`false`). When `true`, the flow deletes the source discharge content document after it's summarized. Returned whenever the action succeeds, whether or not the prompt response is valid.|

## Example

**POST**

This sample request is for the Validate Post-Discharge Patient Summary action. `promptResponse` is a string that contains the prompt template result.


```nolang
{
    "inputs": [
        {
            "promptResponse": "{\"summary\":\"<p>Discharged.</p>\",\"medications\":[{\"name\":\"Lisinopril\",\"genericName\":\"lisinopril\",\"dosageInstructions\":\"10 mg daily\",\"quantity\":\"30\"}],\"appointments\":[{\"appointmentInstructions\":\"In 7 days\",\"provider\":\"Dr. Smith\",\"speciality\":\"Cardiology\"}],\"confidenceScore\":0.92}"
        }
    ]
}
```

This sample response is for a successful call with a valid prompt response.


```nolang
[
    {
        "actionName": "validateDischargePatientSum",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "isValidPromptResponse": true,
            "validatedPayload": "{\"summary\":\"<p>Discharged.</p>\",\"medications\":[{\"name\":\"Lisinopril\",\"genericName\":\"lisinopril\",\"dosageInstructions\":\"10 mg daily\",\"quantity\":\"30\"}],\"appointments\":[{\"appointmentInstructions\":\"In 7 days\",\"provider\":\"Dr. Smith\",\"speciality\":\"Cardiology\"}],\"confidenceScore\":0.92}",
            "summaryHtml": "<p>Discharged.</p>",
            "errorMessage": null,
            "confidenceScore": 0.92,
            "isDocumentDeletionEnabled": false
        }
    }
]
```

## Error Messages

Some failures fail the action. Validation problems succeed the action, set `isValidPromptResponse` to `false`, and return the message in `errorMessage` so the flow can retry the prompt.

### Action Errors

|Scenario|Code|Message|
|--------|----|-------|
|A required parameter is missing or blank.|`REQUIRED_FIELD_MISSING`|You must specify a value for the {0} parameter. {0} is the API name of the parameter.|
|An unexpected error occurs while the action processes the request. The message doesn't include error details.|`UNKNOWN_EXCEPTION`|Something went wrong. Try again or ask your Salesforce admin for help.|
|The invocable action request is null.|`INVALID_INPUT`|Something's not right with the value "{0}" specified for the {1} parameter. Check it and try again. {0} is the invalid value. {1} is the API name of the parameter.|

### Validation Messages

These messages are returned in `errorMessage`. The action doesn't return an error code for them.

|Scenario|Message|
|--------|-------|
|The prompt template returns an empty output.|The prompt template returned an empty output.|
|The prompt response isn't valid JSON, or the JSON isn't an object.|The prompt response isn't a valid JSON object. Check it and try again.|
|A required field is missing. {0} is the API name of the missing field, such as `summary`, `medications`, `appointments`, or `confidenceScore`.|The prompt response is missing the required {0} field.|
|The summary field is blank or isn't text.|The summary field in the prompt response must contain text. Check the Patient Document File.|
|The `medications` or `appointments` field isn't a JSON array. {0} is `medications` or `appointments`.|The {0} field in the prompt response must be a JSON array. Check it and try again.|
|`confidenceScore` isn't a number.|The confidenceScore field in the prompt response must be a number. Check it and try again.|
|`confidenceScore` is less than 0 or greater than 1.|The confidenceScore field in the prompt response must be from 0 to 1. Check it and try again.|
|An unexpected error occurs while the response is checked. The message doesn't include error details.|We couldn't validate the prompt response. Check it and try again.|

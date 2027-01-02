---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1583af4b088bfd2d98625a52794c87f8899e377b4053b8aafb7a21d8c58341b7
title: Parse Post-Discharge Patient Summary Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-parse-discharge-patient-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-parse-discharge-patient-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: affb639287c5872a1279c7c2165a1ae967342669bce469a8f2c1c1f1552b337b
products:
  - Health
---

# Parse Post-Discharge Patient Summary Action

Parses a validated post-discharge patient summary, which is the summary payload of a patient document, and returns the summary, the lists of medications and appointments, and the confidence score.

This action is available in Health Cloud. You must have Health Cloud enabled to use this action.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/parseDischargePatientSum`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`summaryPayload`|String|Required.<br/>The validated patient discharge summary JSON, which is the Summary Payload field of a patient document. Contains a summary, lists of medications and appointments, and a confidence score.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`postDischargeSummary`|Object|The parsed discharge summary. Includes the cleaned HTML `summary`, the `medications` and `appointments` lists, and the `confidenceScore`.|

## Example

**POST**

This sample request parses a validated post-discharge summary. `summaryPayload` is a string that contains the summary JSON.


```nolang
{
    "inputs": [
        {
            "summaryPayload": "{\"summary\":\"<p>Discharged.</p>\",\"medications\":[{\"name\":\"Lisinopril\",\"genericName\":\"lisinopril\",\"dosageInstructions\":\"10 mg daily\",\"quantity\":\"30\"}],\"appointments\":[{\"appointmentInstructions\":\"In 7 days\",\"provider\":\"Dr. Smith\",\"speciality\":\"Cardiology\"}],\"confidenceScore\":0.92}"
        }
    ]
}
```

This sample response is for a successful call. `postDischargeSummary` is an object that contains the summary, medications, appointments, and confidence score.


```nolang
[
    {
        "actionName": "parseDischargePatientSum",
        "errors": null,
        "expectedError": false,
        "invocationId": null,
        "isSuccess": true,
        "outcome": null,
        "outputValues": {
            "postDischargeSummary": {
                "summary": "<p>ok</p>",
                "medications": [
                    {
                        "quantity": null,
                        "name": "Aspirin",
                        "genericName": null,
                        "dosageInstructions": "1 daily"
                    }
                ],
                "confidenceScore": 0.93,
                "appointments": [
                    {
                        "speciality": null,
                        "provider": "Dr. Adams",
                        "appointmentInstructions": "Follow up in 2 weeks"
                    }
                ]
            }
        },
        "sortOrder": -1,
        "version": 1
    }
]
```

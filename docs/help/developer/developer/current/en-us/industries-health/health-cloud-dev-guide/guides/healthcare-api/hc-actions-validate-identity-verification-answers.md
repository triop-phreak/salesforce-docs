---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 139c07297db1a25457c2946fb2ae960c70f4cea04efa76f2de856dbd39530989
title: Validate Identity Verification Answers Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-actions-validate-identity-verification-answers.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-validate-identity-verification-answers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f8c7c03bb11cbc1537d50d794d6e00a38c9e616648403798ed095f2c978b4a4
products:
  - Health
---

# Validate Identity Verification Answers Action

Validates caller-provided answers against the active identity verification session and returns whether verification succeeded.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/validateIdVerifAnswers`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`callerAnswers`|Array|Required<br/>A JSON array of caller-provided answers, where each object contains `label`, `answer`, and `developerName` properties.|
|`verificationContext`|Reference|Required<br/>The identity verification context, which is updated with verifiers upon output.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`verificationSuccessful`|Boolean|Indicates whether all caller-provided answers match the active identity verification session.|

## Example

**Sample Request**


```nolang
{
        "inputs": [
        {
        "verificationContext": {
        "processDefinition": {
        "developerName": "StandardIdentityVerification"
        }
        },
        "callerAnswers": [
        {
        "label": "Date of Birth",
        "answer": "1985-03-22",
        "developerName": "DateOfBirth"
        },
        {
        "label": "ZIP Code",
        "answer": "94105",
        "developerName": "ZipCode"
        }
        ]
        }
        ]
        }
```

**Sample Response**


```nolang
[
        {
        "verificationSuccessful": true,
        "verificationContext": {
        "isSuccess": true,
        "verifiedResult": {
        "verifiers": [
        {
        "developerName": "DateOfBirth",
        "verificationState": "Verified"
        },
        {
        "developerName": "ZipCode",
        "verificationState": "Verified"
        }
        ]
        }
        }
        }
        ]
```


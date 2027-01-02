---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34f3582f4cf66c6fe92e4c280bd8ca16d86503b11143db4cb0f663b38254701b
title: Serialize Identity Verification Context Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-actions-serialize-identity-verification-context.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-serialize-identity-verification-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bd2c1cf081747b07c712959fcbe748b8a2420ee769a804b5b5be199b1038aa5
products:
  - Health
---

# Serialize Identity Verification Context Action

Returns a JSON array of identity verification field descriptors that an Agentforce agent uses to collect caller answers.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/serializeVerificationContext`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`verificationContext`|Reference|Required<br/>An Apex `id_verification__VerificationContext` record that represents the active identity verification session.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`verificationFields`|Array|A JSON array of verification field descriptors with empty answer placeholders. For example, `[{"label":"Date of Birth","answer":"","developerName":"Birthdate_Field"}]`. The agent populates each answer and passes the array as `callerAnswers` to the Identity Verification flow.|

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
        }
        }
        ]
        }
```

**Sample Response**


```nolang
[
        {
        "verificationFields": [
        {
        "label": "Date of Birth",
        "answer": "",
        "developerName": "Birthdate_Field"
        },
        {
        "label": "ZIP Code",
        "answer": "",
        "developerName": "ZipCode_Field"
        }
        ]
        }
        ]
```


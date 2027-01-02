---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5850a9c20b080e2a8949e070192befc8c2072f0a58002a369c4ae4dbcff0773c
title: LearningItemProgressStatus Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdc-enablement/learningitemprogressstatus/apex-enum-sfdc-enablement-learningitemprogressstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-sfdc-enablement-learningitemprogressstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e56880671b1e9a66b90938601d7794c2abf11cc097dd3ca8e53a7932fdb6eb1
products:
  - Salesforce Platform
---

# LearningItemProgressStatus Enum

Represents the status of a user’s progress for a learning item in an Enablement program.

## Usage

To set the progress status in the [sfdc_enablement.LearningEvaluationResult](https://developer.salesforce.com/docs/platform/apex-ref/references/learningevaluationresult/apex-class-sfdc-enablement-learningevaluationresult.md) class, use this enum.

## Enum Values

The following are the values for the `sfdc_enablement.LearningItemProgressStatus` enum.

|Value|Description|
|-----|-----------|
|`NotStarted`|The user hasn't started the custom exercise.|
|`InProgress`|The user's custom exercise is in progress.|
|`Completed`|The user completed the custom exercise.|


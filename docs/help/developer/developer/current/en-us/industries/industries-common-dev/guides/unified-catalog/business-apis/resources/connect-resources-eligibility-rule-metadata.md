---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 195fd4a0c66c4b512fa5a719d4e7fe94b4a8a9cb2e5d97a06887f50b94768622
title: Eligibility Rule Metadata (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/resources/connect-resources-eligibility-rule-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-eligibility-rule-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71f44ee0d8ff322c2a55c99fadd5be165dc086150af6e5c79373d4c84868f1f3
products:
  - Industry Solutions
---

# Eligibility Rule Metadata (GET)

Get metadata details of a decision table based on the provided expression set ID, type, and qualification type.

## Resource



```nolang
/connect/service-automation/eligibility-rule-metadata
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/service-automation/eligibility-rule-metadata
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

66.0

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name        | Type   | Description                                                                   | Required or Optional | Available Version |
| --------------------- | ------ | ----------------------------------------------------------------------------- | -------------------- | ----------------- |
| `decisionTableId`     | String | Unique ID of the decision table for which metadata details are required.      | Optional             | 66.0              |
| `eligibilityRuleType` | String | The type of eligibility rule, which can be qualification or disqualification. | Optional             | 66.0              |
| `expressionSetId`     | String | Unique ID of the expression set for which metadata details are required.      | Optional             | 66.0              |
| `targetType`          | String | Type of the metadata. Valid values are: product, category.                    | Optional             | 66.0              |

## Response Body for GET

[Eligibility Rule Metadata](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-eligibility-rule-metadata.md)

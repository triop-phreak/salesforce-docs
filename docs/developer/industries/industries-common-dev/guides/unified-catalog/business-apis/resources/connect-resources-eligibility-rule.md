---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 800f61570acef24147c786767bb7988d92e972b06b26e0be815334a5f42a8520
title: Eligibility Rule (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/resources/connect-resources-eligibility-rule.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-eligibility-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c146367d97d52bb5e9827832812805e88686019b6dca24a5bbd7b40705e21850
products:
  - Industry Solutions
---

# Eligibility Rule (POST)

Create and update rules associated with decision tables.

## Resource



```nolang
/connect/service-automation/eligibility-rule
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/service-automation/eligibility-rule
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "sourceObjectName": "ProductQualification",
  "sourceObjectRecordId": "1234",
  "decisionTableId": "456",
  "conditionCriteria": "1 AND 2 AND 3 AND 4 AND 5 AND 6 AND 7 AND 8",
  "conditionType": "All",
  "ruleValue": [
    {
      "fieldName": "Country",
      "fieldValue": "USA",
      "operator": "Equals",
      "domainEntity": "Account",
      "domainEntityId": "xyz"
    },
    {
      "fieldName": "ProductId",
      "fieldValue": "123",
      "operator": "Equals",
      "domainEntity": "Account",
      "domainEntityId": "xyz"
    },
    {
      "fieldName": "ParentProductId",
      "fieldValue": "123",
      "operator": "Equals",
      "domainEntity": "Account",
      "domainEntityId": "xyz"
    }
  ]
}
```

### Properties

| Name                    | Type                                                                                           | Description                                                                              | Required or Optional | Available Version |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `condition​Criteria`    | String                                                                                         | Custom logic that's used to decide how the input fields are processed.                   | Required             | 66.0              |
| `conditionType`         | String                                                                                         | Condition logic that's used for input fields.                                            | Required             | 66.0              |
| `decisionTableId`       | String                                                                                         | The unique identifier of the decision table that's associated with the eligibility rule. | Required             | 66.0              |
| `ruleValue`             | [Eligibility Rule Value Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-eligibility-rule-value-input.md)[] | Details of the rule value.                                                               | Required             | 66.0              |
| `source​ObjectName`     | String                                                                                         | Name of the source object associated with the decision table.                            | Required             | 66.0              |
| `sourceObject​RecordId` | String                                                                                         | The unique identifier of the source object record.                                       | Required             | 66.0              |

## Response Body for POST

[Eligibility Rule](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-eligibility-rule.md)

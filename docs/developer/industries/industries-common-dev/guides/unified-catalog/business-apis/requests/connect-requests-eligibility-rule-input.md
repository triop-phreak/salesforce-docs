---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19d8397f3c3a6ab98b322ec19de635b7d96b5a1b56e3c955785ccbc326c42cac
title: Eligibility Rule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/requests/connect-requests-eligibility-rule-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-eligibility-rule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 056300f1c7558f81a31f5c8f6e3e37a929b89472bc66c5c8e3379f60a3c4eac7
products:
  - Industry Solutions
---

# Eligibility Rule Input

Input representation details of eligibility rule associated with the decision table.

## JSON Example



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

## Properties

| Name                    | Type                                                                               | Description                                                                              | Required or Optional | Available Version |
| ----------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `condition​Criteria`    | String                                                                             | Custom logic that's used to decide how the input fields are processed.                   | Required             | 66.0              |
| `conditionType`         | String                                                                             | Condition logic that's used for input fields.                                            | Required             | 66.0              |
| `decisionTableId`       | String                                                                             | The unique identifier of the decision table that's associated with the eligibility rule. | Required             | 66.0              |
| `ruleValue`             | [Eligibility Rule Value Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-eligibility-rule-value-input.md)[] | Details of the rule value.                                                               | Required             | 66.0              |
| `source​ObjectName`     | String                                                                             | Name of the source object associated with the decision table.                            | Required             | 66.0              |
| `sourceObject​RecordId` | String                                                                             | The unique identifier of the source object record.                                       | Required             | 66.0              |

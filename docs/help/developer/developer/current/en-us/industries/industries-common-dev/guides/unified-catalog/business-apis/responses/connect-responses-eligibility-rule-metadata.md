---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5deac6adfe9b2c054c10ea826468d97bcae3f1d195e7e45eba3052c3385b8b8c
title: Eligibility Rule Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/responses/connect-responses-eligibility-rule-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-eligibility-rule-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c47c54ea33190070c7d4fda3482d3e9cae0429bfc029cc572d62210a2bac3970
products:
  - Industry Solutions
---

# Eligibility Rule Metadata

Output representation details of get eligibility rule metadata request.

## JSON Example



```nolang
{
  "message": "Records fetched successfully",
  "status": "success",
  "qualificationDecisionTableDetails": [
    {
      "sourceCriteria": [],
      "sourceObject": "ProductQualification",
      "sourceType": "SingleSobject",
      "status": "Active",
      "usageType": "ProductQualification",
      "cellLevelCriteriaEnabled": true,
      "conditionCriteria": "1 AND 2 AND 3 AND 4 AND 5 AND 6 AND 7 AND 8",
      "conditionType": "All",
      "description": "Product Qualification Decision Table",
      "decisionTableName": "ProductQualificationDT",
      "decisionTableId": "0lDZ80000004CAN",
      "parameters": [
        {
          "columnMapping": "ProductId",
          "dataType": "String",
          "fieldName": "ProductId",
          "isRequired": true,
          "operator": "Equals",
          "sequence": 1,
          "sourceObjectLookUp": "Product2",
          "usage": "Input"
        }
      ]
    }
  ],
  "disQualificationDecisionTableDetails": [
    {
      "sourceCriteria": [],
      "sourceObject": "ProductDisQualification",
      "sourceType": "SingleSobject",
      "status": "Active",
      "usageType": "ProductDisQualification",
      "cellLevelCriteriaEnabled": true,
      "conditionCriteria": "1 AND 2 AND 3 AND 4 AND 5 AND 6 AND 7 AND 8",
      "conditionType": "All",
      "description": "Product DisQualification Decision Table",
      "decisionTableName": "ProductDisQualificationDT",
      "decisionTableId": "0lDZ80000004CAN",
      "parameters": [
        {
          "columnMapping": "ProductId

```

## Properties

| Property Name                          | Type                                                                        | Description                                    | Filter Group and Version | Available Version |
| -------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------ | ----------------- |
| `disQualificationDecisionTableDetails` | [Eligibility Rule Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-eligibility-rule-details.md)[] | Eligibility rule details for disqualification. | Small, 66.0              | 66.0              |
| `message`                              | String                                                                      | Additional information in the response.        | Small, 66.0              | 66.0              |
| `qualificationDecisionTableDetails`    | [Eligibility Rule Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-eligibility-rule-details.md)[] | Eligibility rule details for qualification.    | Small, 66.0              | 66.0              |
| `status`                               | String                                                                      | Status of the request.                         | Small, 66.0              | 66.0              |

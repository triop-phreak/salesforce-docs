---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7802c2409c6f967e72fb1b07882a8f99689c7c6bbaead3bcae3314380f5acf45
title: Step Section Visibility Condition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-step-section-visibility-condition-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-step-section-visibility-condition-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f86088305f96a5b8e7b08dd5ddd95b12c44561eb8dd43941fbade61bbffcdf55
products:
  - Financial Services
---

# Step Section Visibility Condition Input

Input representation of the visibility criteria for a step or step section in a referral form configuration record, including the list of trigger conditions and the logical expression that combines them.

## JSON Example


```nolang
{
  "id": null,
  "logicalExpression": "0 AND 1",
  "triggerConditions": [
    {
      "id": null,
      "apiName": "Referral_Product__c",
      "operator": "Equals",
      "value": "Mortgage",
      "sequence": 1,
      "isDeleted": false
    },
    {
      "id": null,
      "apiName": "Referral_Region__c",
      "operator": "Equals",
      "value": "US-West",
      "sequence": 2,
      "isDeleted": false
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|String|ID of the visibility criteria configured for the step or section. The visibility criteria includes a list of individual conditions and the logical expression that joins them. Required when you update an existing condition set.|Required to update an existing condition set|67.0|
|`logicalExpression`|String|Logical expression that uses the zero-based index of entries in the `triggerConditions` list to combine individual rules. For example, when you supply three conditions the expression `"0 OR (1 AND 2)"` means the section is visible when the first condition matches, or when both the second and third conditions match together.|Optional|67.0|
|`triggerConditions`|[Step Section Condition Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-step-section-condition-management-input.md)[]|List of trigger conditions that determine whether the step or section appears on the screen.|Optional|67.0|


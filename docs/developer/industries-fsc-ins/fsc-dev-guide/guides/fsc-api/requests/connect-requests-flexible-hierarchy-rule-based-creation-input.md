---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da8535f34cb4f617a262d9659de189d77d634adb0076c3731a67803768f263e9
title: Flexible Hierarchy Rule-Based Creation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-rule-based-creation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-rule-based-creation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44aa111b8f261f2efaac2162fad1a65a136bea9c55289ce491a720ff4ce52904
products:
  - Financial Services
---

# Flexible Hierarchy Rule-Based Creation Input

Input representation to create or update flexible hierarchies in bulk asynchronously by applying relationship graph definition rules.

## JSON Example


```nolang
{
  "operationMode": "create",
  "relationshipGraphDefinitionIds": [
    "06JRG000000001AMA2"
  ],
  "rootRecords": [
    {
      "recordId": "001xx000003GZ39AAG",
      "name": "PID8 5-Level Hierarchy"
    }
  ],
  "shouldIncludeAllRootRecords": false,
  "effectiveFromDate": "2026-07-09",
  "effectiveToDate": "2027-07-09",
  "isActive": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effectiveFromDate`|String|Date when the generated hierarchies become effective. Don't specify this parameter when `operationMode` is `update`.|Optional|68.0|
|`effectiveToDate`|String|Date until which the generated hierarchies remain effective. Don't specify this parameter when `operationMode` is `update`.|Optional|68.0|
|`hierarchyIds`|String[]|IDs of the existing hierarchies to apply the rule. Required to update the hierarchies. Specify up to 1,000 records to process for the update operation. Don't specify this parameter when `operationMode` is `create`.|Required if `operationMode` is `update`.|68.0|
|`isActive`|Boolean|Indicates whether the generated hierarchies are active (`true`) or not (`false`). The default value is `true`. Don't specify this parameter when `operationMode` is `update`.|Optional|68.0|
|`operationMode`|String|Specifies whether to create new flexible hierarchies or update existing ones. `create` creates new flexible hierarchies, and `update` synchronizes existing hierarchies with the latest source data.|Required|68.0|
|`relationshipGraphDefinitionIds`|String[]|ID of the relationship graph definition that defines how the hierarchies are generated. Specify one ID at a time. Don't specify this parameter when `operationMode` is `update`.|Required if `operationMode` is `create`.|68.0|
|`rootRecords`|[Root Record Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-root-record.md)[]|Root records to create flexible hierarchies for. Specify up to 1,000 root records. Use this parameter when `operationMode` is `create` and `shouldIncludeAllRootRecords` is `false` or not specified. Don't specify this parameter when `operationMode` is `update`.|Required if `operationMode` is `create` and `shouldIncludeAllRootRecords` is `false` or omitted.|68.0|
|`shouldIncludeAllRootRecords`|Boolean|Indicates whether to generate hierarchies for all root records that match the relationship graph definition (`true`) or not (`false`). Don't specify this parameter when `operationMode` is `update`.|Optional|68.0|


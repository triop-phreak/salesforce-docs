---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f71c4c3e03b9c3ab1aaf67a7017b936797a0040182ad11566596cbe2ca41de5
title: Upsert Configuration Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/mutation-upsertci-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-upsertci-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddccd81d07247721a5dd386a25de78599d0f274b6ca1dccbf9b3b06a68d4bb94
products:
  - Agentforce IT Service
---

# Upsert Configuration Items

Submit a bulk operation to create or update one or more configuration items (CIs).

## Special Access Rules

To upsert configuration items, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner

**See Also**  


-   [REST API Developer Guide: sObject Basic Information](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info.htm)

-   [Get Operation Status](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getstatus-v2.md)

## Request

### JSON example

This example shows a sample request to upsert configuration items in bulk, including parent and relationship details.

```nolang
mutation UpsertConfigurationItems {
  upsertConfigurationItems(
    input: {
      configurationItemRecords: [
        {
          cnfgItemTypeDeveloperName: "F5LoadBalancer"
          parentCnfgItemId: "6780001"
          relationshipType: "runs_on"
          SD_AsNa: "LB-PROD-F5-01"
          SD_St: "Active"
          SD_IpAd: "10.0.2.10"
          cnfgItemTags: [
            {
              key: "abcdef"
              value: "checking"
            }
          ]
        }
      ]
    }
  ) {
    id
    status
    lastModifiedOn
    details
    totalRecordCount
    successRecordCount
    failureRecordCount
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurationItemRecords`|[ConfigurationItemRecords](#configurationitemrecords-input)|An object that contains the payload array containing one or more configuration item objects.|Required|67.0|

## ConfigurationItemRecords Input

Defines the structure for a single configuration item within the mutation payload.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`cnfgItemTypeDevelopername`|String|The developer namer of the configuration item type.|Required|67.0|
|`parentCnfgItemId`|String|The ID of the parent configuration item for which a component configuration item is created.|Optional|67.0|
|`relationshipType`|String|Developer name of the CI Relationship.|Optional|67.0|
|`cnfgItemTags`|[CnfgItemTags](#cnfgitemtags)[]|Tags to assign to the configuration item.|Optional|67.0|
|`discoverySourceDeveloperName`|String|The discovery source developer name.|Optional|67.0|

## CnfgItemTags

Configuration item tags to associate with the configuration item.

|Field|Type|Description|Available Version|
|-----|----|-----------|-----------------|
|`key`|BigInteger|The tag key name.|67.0|
|`value`|String|The tag value.|67.0|

## Response

### JSON example

This example is a sample response from the `uupsertConfigurationItemspsertCI` mutation.

```nolang
{
  "data": {
    "upsertConfigurationItems": {
      "id": 108,
      "status": "Processing",
      "lastModifiedOn": "2025-11-14T10:15:00.123456Z",
      "details": "Job queued - Upsert CI - Canonical API (1 items)",
      "totalRecordCount": 100,
      "successRecordCount": 90,
      "failureRecordCount": 10
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique identifier of the asynchronous job. Use this ID with the `getStatus` query to check the operation progress.|67.0|
|`status`|String|The initial status of the asynchronous job.|67.0|
|`lastModifiedOn`|String|The date and time when the job was last modified. Valid format: `YYYY-MM-DDTHH:MM:SSZ`.|67.0|
|`details`|String|A message indicating the job has been queued and is being processed.|67.0|
|`totalRecordCount`|Integer|The total records in the request.|67.0|
|`successRecordCount`|Integer|The total records processed successfully.|67.0|
|`failureRecordCount`|Integer|The total records that failed.|67.0|

**note:** -   After submitting the `upsertConfigurationItems` mutation, use the returned job `id` with the `getOperationStatus` query to check the operation progress and completion status.
-   When using the `uupsertConfigurationItemspsertCI` operation, you can request any available attribute to be included in the response. The attributes you can include:

    -   Standard Attributes—Attributes are available out-of-the-box.
    -   Custom Attributes—Create and include custom attributes using the sObject API.
-   Add any attribute using its Developer Name. For example, `SD_AsNa`—Asset Name to specify exactly which information you want to receive for your Configuration Items (CIs).


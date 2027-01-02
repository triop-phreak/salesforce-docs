---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c85744827bb031778d72b346cc17e0a512d25083138167654108829c4acfb94
title: Upsert Configuration Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/mutation-upsertci.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-upsertci.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bceead754d733502726281f0a31741be71dbd63622de0e73f6cab273d78a62e
products:
  - Agentforce IT Service
---

# Upsert Configuration Items

Submit a bulk operation to create or update one or more configuration items (CIs). This is an asynchronous operation that returns a job ID, which you can use with the [`getStatus`](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getstatus.md) query to check the operation progress.

## Special Access Rules

To upsert configuration items, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner

## Request

### JSON example

This example shows a sample request to upsert configuration items in bulk, including parent and relationship details.

```nolang
mutation UpsertCI {
  upsertCI(
    input: {
      payload: [
        {
          cnfgItemType: "AWS Load Balancer"
          ciTags: {
            totalElements: 1
            ciTags: [
              {
                type: "KEY_VALUE"
                key: "searchtags"
                keyId: 764952
                valueId: 859952
                value: "s1"
              }
            ]
          }
          parentCiId: "6780001"
          relationshipType: "runs_on"
          SD_AsNa: "LB-PROD-F5-01"
          SD_St: "Active"
          SD_IpAd: "10.0.2.10"
        }
      ]
    }
  ) {
    id
    status
    updatedAt
    details
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`input`|UpsertCIBulkInput|A container object that holds the [`payload`](#upsertci-properties) array containing one or more configuration item objects.|Required|66.0|

## UpsertCI Properties

Defines the structure for a single configuration item within the mutation payload.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`ciTags`|[CiTags](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-cibyid.md#citags)|The tags associated with the configuration item.|Required|67.0|
|`cnfgItemType`|String|The type of configuration item.|Required|66.0|
|`parentCiId`|String|The ID of the parent configuration item for which a component configuration item is created.|Optional|66.0|
|`relationshipType`|String|Developer name of the CI Relationship.|Optional|66.0|

## CiTags Properties

Defines the structure for the configuration item type tags within the mutation payload.

|Field|Type|Description|Available Version|
|-----|----|-----------|-----------------|
|`key`|BigInteger|The tag key or name.|67.0|
|`keyId`|BigInteger|The unique identifier of the tag key.|67.0|
|`type`|String|The tag type: `KEY_VALUE` (key-value pair) or `KEY_ONLY` (key only).|67.0|
|`value`|String|The tag value. This field is null for `KEY_ONLY` tags.|67.0|
|`valueId`|String|The unique identifier of the tag value. This field is null for `KEY_ONLY` tags.|67.0|

## Response

### JSON example

This example is a sample response from the `upsertCI` mutation.

```nolang
{
  "data": {
    "upsertCI": {
      "id": 108,
      "status": "Processing",
      "updatedAt": "2025-11-14T10:15:00.123456Z",
      "details": "Job queued - Upsert CI - Canonical API (1 items)"
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique identifier of the asynchronous job. Use this ID with the `getStatus` query to check the operation progress.|66.0|
|`status`|String|The initial status of the asynchronous job.|66.0|
|`updatedAt`|String|The date and time when the job was created, in YYYY-MM-DDTHH:MM:SSZ format.|66.0|
|`details`|String|A message indicating the job has been queued and is being processed.|66.0|

**note:** -   After submitting the `upsertCI` mutation, use the returned job `id` with the [getStatus](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getstatus.md#get-status-of-operation) query to check the operation progress and completion status.
-   When using the `upsertCI` operation, you can request any available attribute to be included in the response. The attributes you can include:

    -   Standard Attributes: Many attributes are available out-of-the-box.
    -   Custom Attributes: You can create and include custom attributes using the sObject API.
-   Add any attribute using its Developer Name (for example, `SD_AsNa`—Asset Name) to specify exactly which information you want to receive for your Configuration Items (CIs).


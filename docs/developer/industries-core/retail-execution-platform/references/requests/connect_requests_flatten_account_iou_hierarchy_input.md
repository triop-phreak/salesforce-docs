---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2d5cda721b3ea6f24d3f59396c9a0d979700619ad5de411c5a7673f6d09ae0f
title: Flatten Account Internal Organization Unit Hierarchy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_flatten_account_iou_hierarchy_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_flatten_account_iou_hierarchy_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9cbe7bf304ea9f2f0bddf70eda1d5e460d87ef6b4e6c781c728100d110f89ec
products:
  - Consumer Goods
---
# Flatten Account Internal Organization Unit Hierarchy Input

Input representation to flatten the account hierarchies of the specified accounts under an internal organization unit.

## JSON Example

```
{
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "accountIds": [
    "001xx000003GadmAAC"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`internalOrganizationUnitId`|String|Specifies the ID of the internal organization unit under which the specified accounts are flattened.|Optional|68.0|
|`accountIds`|String[]|Specifies the IDs of account records to flatten under the specified internal organization unit. Maximum number of Account Ids per call: 2000.|Optional|68.0|

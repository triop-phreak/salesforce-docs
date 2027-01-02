---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 595b6451f5ce27974bc9c4a17390c167b35bccea8168d12b72d6a9960a260b0d
title: Reorganize Order Distribution Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_reorganize_order_distribution_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_reorganize_order_distribution_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be214ead26596e08c376ec813c4d7814aa6c3bb4ae2c7f83d097fc497c274874
products:
  - Consumer Goods
---
# Reorganize Order Distribution Input

Input representation to reorganize order distribution relevance for the specified accounts under an internal organization unit.

## JSON Example

```
{
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "accountIds": [
    "001xx000003GadmAAC"
  ],
  "orderCutoffDays": 10,
  "orderMaxCount": 1
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`internalOrganizationUnitId`|String|Specifies the ID of the internal organization unit under which the specified accounts have their order distribution reorganized.|Optional|68.0|
|`accountIds`|String[]|Specifies the IDs of account records to reorganize order distribution for under the specified internal organization unit.|Optional|68.0|
|`orderCutoffDays`|Integer|Specifies the number of days before which activated orders are backfilled. Must be greater than 0. Defaults to 10.|Optional|68.0|
|`orderMaxCount`|Integer|Specifies the maximum number of orders to keep distribution-relevant per account. Must be greater than 0. Defaults to 1.|Optional|68.0|

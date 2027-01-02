---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 169ec74efcb50e093a6feaebc5eba9bd598488737381bba1e9cec5c589b67f12
title: Reorganize Visit Distribution Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_reorganize_visit_distribution_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_reorganize_visit_distribution_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc3070d78c075e233dc8b1691daaec13afbd325f20986c4a42925e33552531af
products:
  - Consumer Goods
---
# Reorganize Visit Distribution Input

Input representation to reorganize visit distribution relevance for the specified accounts under an internal organization unit.

## JSON Example

```
{
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "accountIds": [
    "001xx000003GadmAAC"
  ],
  "visitCutoffDays": 10,
  "visitMaxCount": 1
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`internalOrganizationUnitId`|String|Specifies the ID of the internal organization unit under which the specified accounts have their visit distribution reorganized.|Optional|68.0|
|`accountIds`|String[]|Specifies the IDs of account records to reorganize visit distribution for under the specified internal organization unit. Maximum number of Account Ids per call: 2000.|Optional|68.0|
|`visitCutoffDays`|Integer|Specifies the number of days before which completed visits are backfilled. Must be greater than 0. Defaults to 10.|Optional|68.0|
|`visitMaxCount`|Integer|Specifies the maximum number of visits to keep distribution-relevant per account. Must be greater than 0. Defaults to 1.|Optional|68.0|

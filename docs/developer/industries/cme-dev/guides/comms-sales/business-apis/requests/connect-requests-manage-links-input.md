---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92a71d11fbdfccd1a3116597b5a798c2bb9e740282d6b923ffba213da3cf140d
title: Manage Links Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-manage-links-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-manage-links-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44a62e59d378cd7f418dede6416ed0cdbed9d3c3c961c35008cd7a2aa9e043a7
products:
  - Industry Solutions
---

# Manage Links Input

Provide source line items and target line item IDs to link or unlink in a single manage-link request.

## JSON Example


```nolang
{
  "manageLinksRequest": [
    {
      "sourceLineItemId": "801xx0000012AbcAAE",
      "relatedItemIdsToLink": ["801xx0000012DefAAE"],
      "relatedItemIdsToUnlink": ["801xx0000012GhiAAE"]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`manageLinksRequest`|Object[]|List of per-source line item link-management instructions.|Optional|68.0|


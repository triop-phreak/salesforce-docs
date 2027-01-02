---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e8b7d61092bbfa3d44182c8c60706f55d3625ace6097daa98191b9281a0ecd8
title: TaxPreferenceEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/taxpreferenceenum/apex-enum-revsalestrxn-taxpreferenceenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-revsalestrxn-taxpreferenceenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa7b0345c730742b7d0f268bf55c94dca43ff081783db010bc7a01ff7dea27fd
products:
  - Revenue Cloud
---

# TaxPreferenceEnum Enum

Specifies whether to execute or skip the tax calculation step for each sales transaction record. Available in API version 65.0 and later.

## Enum Values

The `RevSalesTrxn.TaxPreferenceEnum` enum includes this value.

|Value|Description|
|-----|-----------|
|`Skip`|Specifies to skip tax calculation request for each sales transaction record. If this value isn't specified, then tax calculation request is performed by default.|

Example `Skip`:




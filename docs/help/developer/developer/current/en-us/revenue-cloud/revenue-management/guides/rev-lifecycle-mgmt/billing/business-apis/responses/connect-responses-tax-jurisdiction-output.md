---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a84597f9766d7263743f505cefb21bf2b4002e1508442ad21936d71c29fbc93
title: Tax Jurisdiction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-tax-jurisdiction-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-jurisdiction-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7159593ba8b30b110b074050da0bf8847e7cecc19bed97a8f3cee8d3d2d1911c
products:
  - Revenue Cloud
---

# Tax Jurisdiction

Output representation of the details of the tax jurisdiction for the tax line.

## JSON Example


```nolang
{
    "country": "US",
    "id": "63000",
    "level": "CIT",
    "name": "SEATTLE",
    "region": "WA",
    "stateAssignedNo": "1726"
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`country`|String|Country of the tax jurisdiction.|Big, 62.0|62.0|
|`id`|String|ID of the tax jurisdiction.|Big, 62.0|62.0|
|`level`|String|Level of the tax jurisdiction, for example, `State` and `Federal`.|Big, 62.0|62.0|
|`name`|String|Name of the tax jurisdiction authority.|Big, 62.0|62.0|
|`region`|String|Parent region of the tax jurisdiction.|Big, 62.0|62.0|
|`stateAssigned​No`|String|Number of the assigned state.|Big, 62.0|62.0|


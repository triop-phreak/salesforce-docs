---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 943eaeae57ec63ed2ea39bd9f8de1cd456c4d4d654b8744abb25759704b7651b
title: Initiate Downgrade Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-initiate-downgrade-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-initiate-downgrade-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35f9f17eaaecc47a3dccb2156263a8c30d945a1c02b61c5c271b1faa307b889b
products:
  - Revenue Cloud
---

# Initiate Downgrade Response

Output representation of the request to initiate a downgrade action.

## JSON Example


```nolang
{
  "salesTransactionId": "0Q09Q000005IkEPSA0"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`salesTransactionId`|String|ID of the sales transaction that’s created by the downgrade action.|Small, 66.0|66.0|


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a54b3a50b1ae3d9738153fdff359e64d40b00d32d2e47688b8ba2c5c715a080
title: CloneSalesQLIs_ToGCartQLIs API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_clonesalesqlis_togcartqlis_api_64997.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_clonesalesqlis_togcartqlis_api_64997.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8578fd50a114aa333055a43c4a7565089d57fa47c9ae724c1420f35502704f9
description: Clone sales quote line items (QLIs) to working cart QLIs.
products:
  - Communications
release: "264"
---
# CloneSalesQLIs\_ToGCartQLIs API

Clone sales quote line items (QLIs) to working cart QLIs.

This API is used with the CloneSalesQuoteToWorkingCart Vlocity Integration Procedure (VIP) to copy the sales QLIs to the working cart QLIs.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/CloneSalesQLIs_ToGCartQLIs/
```

## HTTP Method

POST

## Request

```
{
  "SalesQuoteId": "0Q03h000000Tu4q",
  "RootItemIds": [{
    "Id": "0QL3h000000gv5UGAQ"
  },
  {
    "Id": "0QL3h000000gv5eGAA"
  }],
  "MemberId": "a455w000002AMe7AAG"
}
```

## Response

```
{
  "GroupCartId": "0Q03h000000TpbH"
}
```
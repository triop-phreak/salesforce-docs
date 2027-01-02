---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f009ce9af6b9123c12da1c04cf5db1e8319a9538f570751ed666ffc2f5a04d81
title: Create Cart (assetToOrder)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-create-cart__assettoorder-.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-create-cart__assettoorder-.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5100e3521d29534ca8ba22ba792060a94247d02b1617d5df92f4702f68f943ee
products:
  - Industry Solutions
---
# Create Cart (assetToOrder)

Create orders from existing assets by performing move, add, change, and delete (MACD) actions. Use assetToOrder only for Future Dated Orders.

**note:** - The inputFields is not supported for AssetToOrder (subaction as assetToOrder).
- This API only accepts dates in the format `YYYY-MM-DDTHH:MM:SS.sss.000+0000`.
  For example, `2023-01-24T11:13:33.000+0000`.

```nolang
POST /v2/carts
```


## Remote Method

```nolang
assetToOrder
```

## REST Handler

```nolang
APICreateCartsCpqV2
```

## Apex Remote Service

```nolang
CpqAppHandler
```


## Apex Remote Input Map

```nolang
{
"methodName":"assetToOrder",
"id":"02i3O000006PrKSQA0,02i3O000006PrKSQB0",
"accountId":"801360000008eNU",
"requestDateTime":"2021-10-7"
}
```

## Package

Communication (vlocity_cmt)

## API Parameters and Response Format

For API parameter names and descriptions, see [Cart-Based API Swagger Reference](https://developer.salesforce.com/docs/industries/cme/references/cpq?meta=Summary).

## Resource Information

| Response Format | JSON                                      |
| --------------- | ----------------------------------------- |
| Resource URL    | `/services/apexrest/{namespace}/v2/carts` |


## Example Request

To raise a Change Order for a specific time and date:

```nolang
{
"subaction": "assetToOrder",
"id": "02i3O000006PrKSQA0",
"accountId": "0013O00000N6TEN",
"requestDateTime": "2021-11-10 10:24:04"
}
```

To raise a Change Order on the current time and date:

```nolang
{
"methodName":"assetToOrder",

"id":"02i3O000006PrKSQA0,02i3O000006PrKSQB0",
"accountId":"801360000008eNU",
"requestDateTime":"2021-10-7"
}
```

## Example Response

```nolang
{
 "error": "OK",
 "errorCode": "INVOKE-200",
 "result": {
 "actions": "0x6be19049",
 "data": "0x7988afe5",
 "messages": "0x1c660bd",
 "records": "0x37796bf6",
 "totalSize": 0
 }
}
```

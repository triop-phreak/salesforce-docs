---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbb2575e78d359056a0499340ff07dc519a67499511bcfd653453e12c2ad54e1
title: Place Advanced Order Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/place-advanced-order-output.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/place-advanced-order-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b30373f7360bc0fd916f902b56ad03eb17de10705ce48410eff547343ad25ba3
products:
  - Industry Solutions
---
# Place Advanced Order Output

The output for the Place Advanced Order Transaction API.

## JSON example

```json
{
  "placeSalesTransactionResponse": {
    "contextDetails": {
      "contextId": "0eARM00000004CxYAM",
      "isBuiltInTransaction": false
    },
    "errorResponse": [],
    "isSuccess": true,
    "salesTransactionId": "801LT000018IrK5YAK"
  }
}
```

## Properties

| Property Name                   | Type   | Description                                                                                         | Filter Group and Version | Available Version |
| ------------------------------- | ------ | --------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `placeSalesTransactionResponse` | Object | The Place Sales Transaction response containing the success status, created record IDs, and errors. | Small, 68.0              | 68.0              |

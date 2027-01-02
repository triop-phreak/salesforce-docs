---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e0c371111211fd835100d4c1a7476ea2001ad8915b3f4e758c9f56f350886ed
title: CSRBaseItemFormat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-csrbaseitemformat.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-csrbaseitemformat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b2eade9a3d239a1af5364029dd8d0a71ad80c41ad1e9ab935d62332fbec7006
products:
  - Media
---

# CSRBaseItemFormat

This Omnistudio Data Mapper transforms the getCartItem response and gives the details of the items in the cart.

## Sample Input


```nolang
{
  "messages": [],
  "records": [
    {
      "exp_media__Action__c": {
        "actions": {},
        "alternateValues": null,
        "dataType": "PICKLIST",
        "editable": true,
        "fieldName": "exp_media__Action__c",
        "hidden": false,
        "label": "Action",
        "messages": [],
        "originalValue": null,
        "previousValue": null,
        "value": "Add"
      },
      "exp_media__AssetReferenceId__c": {
        "actions": {},
        "alternateValues": null,
        "dataType": "STRING",
        "editable": true,
        "fieldName": "exp_media__AssetReferenceId__c",
        "hidden": true,
        "label": "Asset Reference Id",
        "messages": [],
        "originalValue": null,
        "previousValue": null,
        "value": "2005974c-5844-33f8-81a9-f15ac09e2c48"
      },
  ],
  "totalSize": 2
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|messages|Required|
|records|Required|

## Sample Output


```nolang
{
  "CartItems": [
    {
      "Price": 15,
      "ItemName": "Play",
      "Action": "Add",
      "Description": "An extensive amount of the most popular channels that people love.",
      "cartId": "8014W000001ZFjHQAW",
      "AccountId": "0014W000029eKO8QAM"
    },
    {
      "Price": 0,
      "ItemName": "Play Plus",
      "Action": "Disconnect",
      "Description": "An extensive amount of the most popular channels, plus HBO, Showtime and other premium channels.",
      "cartId": "8014W000001ZFjHQAW",
      "AccountId": "0014W000029eKO8QAM"
    }
  ]
}
```

## Called By

-   Workflow: Agent console Change Base Package

    -   Omniscript: vpls360csrChangeBasePackage

        -   Integration Procedure: VPL360_CsrBasePackPosttocart


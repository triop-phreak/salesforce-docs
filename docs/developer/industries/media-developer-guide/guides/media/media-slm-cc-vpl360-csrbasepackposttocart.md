---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 956a08e2b31dc9ae77384a2fd0da5e6346ad980967cb7e66d2d9048f2c97f86b
title: VPL360_CsrBasePackPosttocart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl360-csrbasepackposttocart.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl360-csrbasepackposttocart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85e2e2b6af72d83695207063ef01a8f327469140546cf489a4e2c05547d88b8e
products:
  - Media
---

# VPL360_CsrBasePackPosttocart

This Integration Procedure gets the available base packages and also gets cart items to display in the agent console while changing a base package for a subscriber.

## Sample Input


```nolang
{
    "cartId": "8014W000000lIYFQA2",
    "itemId": "01u4W00000B994jQAB"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|cartId|Required|
|itemId|Required|

## Sample Output


```nolang
{
  "PreviousTotal": "$52.00/Mo",
  "review": {
    "CartItems": [
      {
        "Price": 15,
        "ItemName": "Play",
        "Action": "Add",
        "AccountId": "0014W000029kBVyQAM",
        "cartId": "8014W000000lIYFQA2",
        "Description": "An extensive amount of the most popular channels that people love."
      },
      {
        "Price": 30,
        "ItemName": "Play Plus",
        "Action": "Disconnect",
        "AccountId": "0014W000029kBVyQAM",
        "cartId": "8014W000000lIYFQA2",
        "Description": "An extensive amount of the most popular channels, plus HBO, Showtime and other premium channels."
      }
    ]
  }
}

```

## Called By

-   Flows:


    -   Agent console: Change Base Package

-   Components:


    -   Omniscript: vpls360csrChangeBasePackage


## Calls

-   Data Mapper: DRPreparePayload

-   Data Mapper: CsrBaseItemFormat

-   Data Mapper: GetAccountAssets

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: getCartsItems

-   Remote Action:


    -   Class: vlocity_cmt.CpqAppHandler

    -   Method: postCartItems



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: defa8645ddcb9ac8fc24b518dd3b90c781a6ed6c07b49464d1ea7ae65f7846ae
title: VPLS360_notifyUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360-notifyuser.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360-notifyuser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9486cd414bf4fcc97146a1002eef7cda30e5811f2a8157aa6246fbd0e0579e8c
products:
  - Media
---

# VPLS360_notifyUser

This Integration Procedure sends the subscriber an email with the order details.

## Sample Input


```nolang
{
	"customerName": "John",
	"encryptedString": "kmakSQljSYLOAZLoMEp****",
	"userId": "0054W00000DMUqoQAH"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|customerName|Required|
|encryptedString|Required|
|userId|Required|

## Sample Output

The order details are sent to the user as an email.

## Called By

-   Flows:


    -   Web shop: Order Confirmation

-   Components:


    -   LWC: vplS360CartComponent.js


## Calls

-   Data Mapper: getCustomerOrder

-   Integration Procedure: VPLS_360_addTag

-   Remote Action: DecryptOrder


    -   Class: VPLUserDetails

    -   Method: decryptInput



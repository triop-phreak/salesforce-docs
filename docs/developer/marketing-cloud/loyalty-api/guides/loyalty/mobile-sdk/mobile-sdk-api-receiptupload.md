---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ed4180bdc8e4d97e3fb58b06bbe390eac07369153e2e872fb40928fc12fcf5e
title: Receipt Upload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-receiptupload.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-receiptupload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd9c10b559a1de4f491b38f9c95201783f8fb5fa6d68cb13967948e2675ce0b9
products:
  - Loyalty Management
---

# Receipt Upload

Upload and scan a receipt with a receipt scanning app that uses optical character recognition to read and interpret receipts. For the unlocked package, this API uploads the image into the Amazon S3 bucket.

## Resource



```java
services/apexrest/upload-receipt
```

## Rest Method Type

PUT

## Signature



```java
curl --location --request PUT 'https://yourInstance.salesforce.com/services/apexrest/upload-receipt/?membershipnumber=124345696' \
--header 'Content-Type: image/jpeg' \
--header 'Authorization: Bearer 00DB000000FX0aR!ARQAQCyXQGgMcxjFvjs1hnPCDJEZyPavtzxM26XvjDU.gr56iTgkGp_EQCZ0yyi1QZzILDqO1my3KpJqhKAOc56o4jqx6CxU' \
--header 'Cookie: BrowserId=MZ4W4WebEe6bX0_gtfh0Tw; CookieConsentPolicy=0:1; LSKey-c$CookieConsentPolicy=0:1' \
--data '@1jFvSuLyR/Alpine receipt (4) (1) (2).jpg'

```

## Input Parameters

| Parameter          | Type   | Description                          | Required or Optional |
| ------------------ | ------ | ------------------------------------ | -------------------- |
| `membershipnumber` | String | The unique identifier of the member. | Required             |

## Sample Output



```java
{
  "status" : "Success",
  "message" : "b9746ab0-fea3-b9ef-dc9c-ea5b905a822e.jpeg",
  "errorCode" : ""
}

```

## Output Parameter

| Parameter   | Type    | Description                                                 |
| ----------- | ------- | ----------------------------------------------------------- |
| `errorCode` | Integer | The error code if the transaction fails for any reason.     |
| `message`   | String  | The error message if the transaction fails for any reason.  |
| `status`    | String  | The status of the receipt upload.                           |

**See Also**

- [_Salesforce Help_: Set Up Amazon Web Services](https://help.salesforce.com/s/articleView?id=sf.loyalty_receipt_setaws.htm)
- [_Salesforce Help_: Set Up Salesforce Org With Loyalty Management Receipt Scanner Kit Unlocked Package](https://help.salesforce.com/s/articleView?id=sf.loyalty_receipt_setup_unlocked_package.htm)

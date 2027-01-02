---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcd2c749e88ceb16a4f164d942ecd63e101a11c157899b96163b2186f36bd4b3
title: Considerations Before You Upload a Receipt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-beforeupload.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-beforeupload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4883ed514a6b290a527b026b527533576d28400634e4314ee4ff5aa80d86fa2a
products:
  - Loyalty Management
---

# Considerations Before You Upload a Receipt

Members can upload receipts of products purchased at third-party stores, and get rewards for eligible purchases.

|Required Editions|
|-----------------|
|The Loyalty Management mobile app is available in: all editions that have Loyalty Management and Receipt Scanning enabled|

To ensure the receipt upload and scan process is seamless, check these conditions before you upload a scanned receipt.

-   The receipt is legible, and not torn or rumpled.
-   The size of the receipt file is less than 5 MB.
-   The receipt is valid and accurate, and contains this data:

    -   purchase date
    -   receipt number
    -   store name and address,
    -   product information
    -   quantity purchased
    -   price of a unit
    -   total price
    -   any other information that’s mandatory to process the receipt.
-   The receipt isn’t duplicated.
-   The receipt’s date format matches the store’s date format that’s specified in the Accepted Date Format custom metadata type.

    The custom metadata type supports theese date formats:

    -   mm-dd-yyyy
    -   dd-mm-yyyy
    -   yyyy-mm-dd
    -   mm.dd.yyyy
    -   dd.mm.yyyy
    -   yyyy.mm.dd
    -   mm/dd/yyyy
    -   dd/mm/yyyy
    -   yyyy/mm/dd


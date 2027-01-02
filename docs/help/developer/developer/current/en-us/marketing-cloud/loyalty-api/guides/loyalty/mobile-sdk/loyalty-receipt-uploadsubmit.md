---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 662bede9cfb4f2dee5485d95901aeebcbfd7d8197bf76a7d189e619c84de0ae2
title: Upload and Submit a Receipt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-uploadsubmit.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-uploadsubmit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68e4fc5a6222e270bcd0548e415ebe714977a6e05e75f2a0fb1fb9d415b2a5d7
products:
  - Loyalty Management
---

# Upload and Submit a Receipt

Members can upload receipts from their third-party store purchases that are less than 5 MB, and get loyalty points for eligible receipt line items. After the receipt is scanned, members can review the line items detected by the Expense Analysis API and then submit the receipt.

|Required Editions|
|-----------------|
|The Loyalty Management mobile app is available in: all editions that have Loyalty Management and Receipt Scanning enabled|

1.  On the home screen of the iOS or the Android Loyalty Management mobile app, tap ![Receipt icon](https://developer.salesforce.com/media/loyalty-api/loyalty_receipt_icon.png).

2.  Tap **New**, and provide access to your photo library.

3.  Tap the camera, and click the photo of a receipt or tap the gallery icon and upload a receipt from your mobile device.

4.  Tap **Upload**.

    The receipt is processed and the results show eligible and ineligible items from the receipt.

5.  Select an option:


    -   If the processed receipt results are accurate, tap **Submit**, and then tap **Done**.

        The receipt is submitted and the screen shows the number of loyalty points credited for the receipt.

    -   To rescan or upload another receipt, tap **Try Again**.
    -   If your receipt doesn’t list all eligible items, tap **Request a Manual Review**.

        Enter a reason for the manual request, and tap **Submit**.


-   **[What Happens When Members Upload Receipts](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-afterupload.md)**  


    Members can upload receipts of their third-party store purchases and after they upload the receipts, the Expense Analysis API scans the receipts and reviews the eligibility of the receipt.

-   **[What Happens When Members Submit Receipts](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-aftersubmit.md)**  


    After members submit receipts, they can view the submitted receipts and the line items for which they are rewarded from their loyalty management mobile app.

-   **[What Happens When Members Submit Receipts for Manual Review](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-manualreview.md)**  


    If the eligible items of a receipt don’t show all items or if there’s an incorrect evaluation of loyalty points for the receipt, members can submit the receipt for a manual review.



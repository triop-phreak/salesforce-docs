---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5e1ac8bf762677a8259480c3c7b9ab1bef70c218bd639ae89ddc47f551f7d88
title: What Happens When Members Submit Receipts for Manual Review
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-manualreview.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-manualreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8db58212e3937f5d4dfad83f7bfc23e1917742805c7cc0b761e46270dca447e7
products:
  - Loyalty Management
---

# What Happens When Members Submit Receipts for Manual Review

If the eligible items of a receipt don’t show all items or if there’s an incorrect evaluation of loyalty points for the receipt, members can submit the receipt for a manual review.

|Required Editions|
|-----------------|
|The Loyalty Management mobile app is available in: all editions that have Loyalty Management and Receipt Scanning enabled|

Here’s what happens when the receipt is submitted for manual review.

-   The ReceiptStatusUpdate Apex class runs the Receipt Status Updation API, to update the status of the receipt to Manual Review.
-   The ReceiptUpdateTrigger updates the receipt record.

To view the receipt in the Loyalty Management app, loyalty program managers go to the App Launcher, and find and select **Receipts**. After the admin or loyalty program manager manually completes the review, the Receipts screen on the mobile app shows the status of the receipt. If the receipt is manually approved, the member gets loyalty points for the eligible items.

**tip:** Admins can also add the Receipts related list on the Loyalty Program Member record. This allows program managers to review all the receipts that are pending review for a loyalty program member.


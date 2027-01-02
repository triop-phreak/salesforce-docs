---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 770173e0c3558b6cdeded13521b64876c4c4cb1eaea865e68766faafbd0413a8
title: What Happens When Members Upload Receipts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-afterupload.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-afterupload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 942a43cddff9d7720b92d032551fa515b9302a6fd60cd23e02ee8ea0972ae922
products:
  - Loyalty Management
---

# What Happens When Members Upload Receipts

Members can upload receipts of their third-party store purchases and after they upload the receipts, the Expense Analysis API scans the receipts and reviews the eligibility of the receipt.

|Required Editions|
|-----------------|
|Available in: all editions that have Loyalty Management and Receipt Scanning enabled|

Here’s what happens in the Loyalty Management Receipt Scanner Kit unlocked package org when members upload their receipts.

-   The ReceiptUpload Apex class runs the Receipt Upload API to upload the receipt.
-   Then, the ReceiptScanningControllerUtils Apex class runs the Expense Analysis API to scan receipts uploaded by members.
-   The ExpenseAnalysis class runs the Expense Analysis API to analyze the receipt.
-   The API scans the receipts and provides a response, which is stored in the ReceiptScanningResponseWrapper class. The response consists of the store details, receipt ID, number, and date, and the detected line item details. The response also shows a confidence value, if applicable.


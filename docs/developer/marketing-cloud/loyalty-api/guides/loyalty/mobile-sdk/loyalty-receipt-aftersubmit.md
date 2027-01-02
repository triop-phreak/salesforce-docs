---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9f06cb1c75ec502198ef6fca6f05914a975ec20bfb7f8b1d933eb32e6addc5d
title: What Happens When Members Submit Receipts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-aftersubmit.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-aftersubmit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d204c56ea9b33642a3c4758f3e240e4f15d0f55c545d07b02f6eeeca9570e81
products:
  - Loyalty Management
---

# What Happens When Members Submit Receipts

After members submit receipts, they can view the submitted receipts and the line items for which they are rewarded from their loyalty management mobile app.

|Required Editions|
|-----------------|
|The Loyalty Management mobile app is available in: all editions that have Loyalty Management and Receipt Scanning enabled|

Here’s what happens in your Loyalty Management Receipt Scanner Kit unlocked package org after members submit their receipts.

-   The ReceiptStatusUpdate Apex class runs the Receipt Status Updation API, to update the status of the receipt to Processed.
-   The ProcessTransactionJournal Apex class runs the [Transaction Journal Execution Business API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_loyalty_program_realtime.htm), which creates and processes transaction journals.
-   The RulesEngineResponseWrapper class deserializes the response from the Rules Engine API that includes transaction journal details. The response provides loyalty points, which are shown in the mobile app.
-   The Receipt Status Updation API creates and processes receipt records for each line item.


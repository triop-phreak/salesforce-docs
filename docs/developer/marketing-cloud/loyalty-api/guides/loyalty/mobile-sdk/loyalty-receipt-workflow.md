---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99e09f3f23346ab9dacd743d857756d281d96f3956f85f0be8f7a8324c8d7099
title: Receipt Scanning Workflow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-receipt-workflow.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-receipt-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ac0e4c83271184bb9150d1964a6b7f2a8adeb757ee6e2ca42d9bdcbc35d8c14
products:
  - Loyalty Management
---

# Receipt Scanning Workflow

The receipt scanning workflow describes how a program member uploads and scans a receipt, verifies the scanned result, and earns loyalty points.

![Receipt Scanning Workflow](https://developer.salesforce.com/media/loyalty-api/loyalty_receipt_workflow.png)

-   After a member uploads a receipt by using the Loyalty Management iOS or Android mobile app, the Receipt Upload API is automatically run to encode the receipt. 

-   The AnalyzeExpense API is then automatically executed for the encoded receipt, and the response creates a record to store the receipt data in an Amazon S3 bucket. The API scans the uploaded receipt and provides the details of the receipt as a response. The response is saved in the custom object, Receipts, in the Loyalty Management app. The member then previews the scanned results on the mobile app, and submits the receipt. A transaction journal is created for each line item in the receipt.

-   If the member submits the receipt for a manual review, the loyalty program manager or admin reviews, and approves or rejects the receipt.

    If the program manager approves the receipt, the Receipt Status Updation API updates the status of the receipt to Processed, updates the reward points, and creates a transaction journal for each line item in the receipt. The RulesEngineResponseWrapper Apex class shows the response returned from Transaction Journal Execution API that includes the transaction journal details.



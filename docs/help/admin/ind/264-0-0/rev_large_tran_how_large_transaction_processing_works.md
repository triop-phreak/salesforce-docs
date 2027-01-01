---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3efd47da37f956afc5e21f3305ac9a21d2e6ea5f99d18dc85f2313f57a75689
title: How Large Transaction Processing Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_how_large_transaction_processing_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_how_large_transaction_processing_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cb0b8c87879244548cbd8715113f6ff3b67be1bbe04c15b8775d98371b32b8d
description: Large transactions process up to 15,000 lines in the background. Compare standard and large processing, convert a quote or order to a large deal, and choose the setup, considerations, or document-generation topic for next steps.
products:
  - Revenue Cloud
release: "264"
---
# How Large Transaction Processing Works

Large transactions process up to 15,000 lines in the background. Compare standard and large processing, convert a quote or order to a large deal, and choose the setup, considerations, or document-generation topic for next steps.

## Compare Standard and Large Transaction Processing

Review the processing behavior for standard and large transactions in Revenue Cloud.

   
| Processing Behaviour | Transaction Size | Timing | User Experience |
| --- | --- | --- | --- |
| Standard | 1–1,000 lines | Synchronous (immediate) | Results show instantly. The user can continue working. |
| Large | 1,001–15,000 lines | Asynchronous (background) | Job queued. You will receive a notification upon completion. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The default sync line limit is 1,000. Extensions to 2,000 require a request through your Salesforce account executive. Data complexity, such as bundles, tax, and catalog configurations, determines success at the higher limit, and it can't guarantee success for every transaction shape, so you should test with representative data before production use. For example, testing successfully processed 2,000-line transactions with 20 catalog entries and one group, 50 entries across 20 groups with tax, and native bundles with 100 bundle roots and 800 generated lines, though results vary by products, bundles, groups, attributes, tax, configuration rules, and operation type.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- To create and manage large transactions, use the Sales Transaction Line Editor.
- To convert a standard transaction into a large deal, select **Is Large Deal** on the details page of a quote or an order.
- After you enable large deals, you can't turn this feature off. All transactions that are converted to large deals are processed asynchronously.
- If your organization uses Large Transactions, review the context reuse limitations that apply to all transaction types before enabling this preference.

## What Sales Reps Can Do with Large Transactions

Close enterprise-scale deals in Revenue Cloud with sales transactions of up to 15,000 line items. Build large quotes across multiple requests of up to 5,000 line items each. For example, three requests of 5,000 to reach the 15,000 line total. Large transactions process asynchronously in the background, with a real-time progress bar keeping your sales reps informed as jobs complete. Reps can also clone large-transaction quotes, sync high-volume quotes to opportunities without delays, and generate quote and order documents to share with customers.

## Find Related Large Transaction Topics

- Set up asynchronous quote to opportunity sync across your org. See [Set Up Background Opportunity Sync](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_set_up_background_opportunity_sync.htm&language=en_US).
- Create sales transactions with up to 15,000 lines to accommodate large quantities of products. Use [Considerations for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_considerations_for_large_transactions.htm&language=en_US) to understand feature support, pricing behavior, and limitations for large transactions.
- Generate documents from high-volume transactions, such as large telecom invoices, manufacturing quotes, and insurance schedules. See [Generate Documents for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_generate_documents_for_large_transactions.htm&language=en_US).
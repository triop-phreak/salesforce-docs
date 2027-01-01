---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b9d05c897648b99912d77e3f3ba65d2eae2891c66f3ed0ba2b4b3bcf142efd3
title: Large Transactions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_large_transactions_in_revenue_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_large_transactions_in_revenue_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5640a3c2af60ae6092bf1fd2c6ae2dc0db8576822977b1b365ba5bb4446fbb52
description: Close enterprise-scale deals in Revenue Cloud with sales transactions of up to 15,000 line items. Large transactions process asynchronously in the background, with a real-time progress bar keeping your sales reps informed as jobs complete. Reps can also clone large-transaction quotes, sync high-volume quotes to opportunities without delays, and generate quote and order documents to share with customers.
products:
  - Revenue Cloud
release: "264"
---
# Large Transactions in Revenue Cloud

Close enterprise-scale deals in Revenue Cloud with sales transactions of up to 15,000 line items. Large transactions process asynchronously in the background, with a real-time progress bar keeping your sales reps informed as jobs complete. Reps can also clone large-transaction quotes, sync high-volume quotes to opportunities without delays, and generate quote and order documents to share with customers.

- **[How Large Transaction Processing Works](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_how_large_transaction_processing_works.htm&release=264.0.0&type=5)**  
    Large transactions process up to 15,000 lines in the background. Compare standard and large processing, convert a quote or order to a large deal, and choose the setup, considerations, or document-generation topic for next steps.
- **[Use Large Transaction Processing on Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_use_large_transaction_processing_on_quotes_and_orders.htm&release=264.0.0&type=5)**  
    Turn on Large Transaction Processing and add the Large Deal field to quote and order record pages so that users can mark transactions as large deals.
- **[Considerations for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_considerations_for_large_transactions.htm&release=264.0.0&type=5)**  
    Create sales transactions with up to 15,000 lines to accommodate large quantities of products. Use this reference to understand feature support, pricing behavior, and limitations for large transactions.
- **[Generate Documents for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_generate_documents_for_large_transactions.htm&release=264.0.0&type=5)**  
    Generate documents from high-volume transactions, such as large telecom invoices, manufacturing quotes, and insurance schedules by using Context Service to transform datasets that exceed standard processing limits. To use Data Processing Engine (DPE) transformations with large processing, contact your Salesforce account executive to enable the DpeLargeScaleTfrmEnabled permission in your org. This table outlines how document generation behaves for standard and large datasets.
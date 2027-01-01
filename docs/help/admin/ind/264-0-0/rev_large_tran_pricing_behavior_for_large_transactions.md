---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6be9ee3863447b5265ac1146e39ffb1a6c555fdf7ed138ae06482a3fa05788d7
title: Pricing Behavior for Large Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_pricing_behavior_for_large_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_pricing_behavior_for_large_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 407d8eda5f7115bc947e57fc29d864c342d158f4f83552d5ec4d7e45edfd5b29
description: Use procedure plans, delta pricing, contract pricing, and cumulative pricing on Large Transactions, including which capabilities apply and which limitations to plan for.
products:
  - Revenue Cloud
release: "264"
---
# Pricing Behavior for Large Transactions

Use procedure plans, delta pricing, contract pricing, and cumulative pricing on Large Transactions, including which capabilities apply and which limitations to plan for.

- **[Procedure Plans](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_procedure_plans.htm&release=264.0.0&type=5)**  
    A procedure plan selects which pricing procedure runs for a transaction. Instant pricing and configurator pricing both use a procedure plan. One plan can cover standard transactions and Large Transactions if you define a separate pricing procedure for each type.
- **[Delta Pricing](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_delta_pricing.htm&release=264.0.0&type=5)**  
    Delta pricing recalculates only modified lines and their dependent lines instead of repricing the entire transaction. This feature supports transactions with up to 15,000 lines.
- **[Contract Pricing](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_contract_pricing.htm&release=264.0.0&type=5)**  
    Revenue Cloud applies contract pricing when you create quotes or orders. This table outlines how contract pricing behaves for large transactions.
- **[Cumulative Pricing](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_cumulative_pricing.htm&release=264.0.0&type=5)**  
    Cumulative pricing evaluates tier discounts across related lines. This table outlines how evaluation order differs between standard and large transactions.
- **[Pricing Limitations](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_pricing_limitations.htm&release=264.0.0&type=5)**  
    Review pricing limitations for Large Transactions, including Headless Pricing API, decision tables, and when delta pricing doesn’t improve performance.
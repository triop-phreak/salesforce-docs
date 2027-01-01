---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21901636e7dfb66f1aead7c8bb6703812ee9b13d5f21afead84e4fb32000dd4f
title: Consumer Goods Cloud Trade Promotion Management Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_tpm_datamodel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_tpm_datamodel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb5b2a9d05d51a1881a40992592e16afd5184462486e290d8b4002aeb8b7869e
description: The Trade Promotion Management (TPM) data model is used to manage promotions, tactics, funds, and claims for customers and their products. You can use TPM to increase your market share or introduce new products to strengthen your brand.
products:
  - Consumer Goods
release: "264"
---
# Consumer Goods Cloud Trade Promotion Management Data Model

The Trade Promotion Management (TPM) data model is used to manage promotions, tactics, funds, and claims for customers and their products. You can use TPM to increase your market share or introduce new products to strengthen your brand.

The image shows the main objects in the Trade Promotion Management data model.

![Objects and relationships in the TPM data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/TPM_datamodel.png)

First, a management team defines targets to achieve in the current fiscal year based on the team’s performance in the previous year. Then these country- or region-level targets are broken down and shown to at the account level on the Account P&L that Key Account Managers can view. Various promotions are planned to achieve these planned targets. Funds are allocated to KAMs to plan and manage their promotional activities. KAMs can also manage other aspects of TPM, such as assortment, tactics, and claims.

- **[Main Objects in the Trade Promotion Management Data Model](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_data_model_key_objects.htm&release=264.0.0&type=5)**  
    Find the API names and descriptions of the main TPM objects, such as Advanced Promotions, Claims, Funds, and Tactics, that a Key Account Manager uses to budget, plan, and run promotions.
- **[Master Data](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_master_data.htm&release=264.0.0&type=5)**  
    Master Data includes data related to accounts, products, assortments, and users. Use Master Data to collect, aggregate, and distribute data consistently across business processes, such as promotions, tactics, funds, and claims.
- **[Main Objects in Customer Master](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_customer_and_related_key_objects.htm&release=264.0.0&type=5)**  
    Customer Master objects store information about customer hierarchies, contacts, users, roles, and relationships.
- **[Main Objects in Product Master](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_product_masterdata_key_objects.htm&release=264.0.0&type=5)**  
    Product Master objects contain details of all sellable products, advertising material, and competitor products. Products in a promotion are defined through the product resolution using various product filter expressions.
- **[Main Objects in User and Substitution](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_user_master_key_objects.htm&release=264.0.0&type=5)**  
    Use the User and Substitution objects to store and manage substitutes for unavailable sales reps. The substitute performs key tasks for the reps’ accounts for specific periods.
- **[Main Objects in Product Assortment](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_product_assortment_key_objects.htm&release=264.0.0&type=5)**  
    Find the key objects, such as Account, Product Assortment, and Sales Org, used to create and maintain product assortments for stores.
- **[Main Objects in Advanced Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_advanced_promotions_key_objects.htm&release=264.0.0&type=5)**  
    Find the API names and descriptions of the core objects, such as Account, Tactic, KPI, and Promotion Templates, that support Advanced Promotions in the TPM data model.
- **[Main Objects of Tactics](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_tactics_key_objects.htm&release=264.0.0&type=5)**  
    Use the Tactics objects to run promotions. Tactics are the tasks in a promotion, such as displays, advertisements, consumer price reductions, and allowances.
- **[Main Objects in Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_funds_key_objects.htm&release=264.0.0&type=5)**  
    Funds are budgets allocated for promotional activities. Expand your account, market, or brand by using the objects of Funds to manage and transfer promotional budgets.
- **[Main Objects in Rate-Based Funding (RBF)](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_rbf_key_objects.htm&release=264.0.0&type=5)**  
    Use the RBF objects to create flexible budgets and facilitate a fair-share distribution of the trade budget to retailers.
- **[Main Objects in Multi-Fund Transactions](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_mft_key_objects.htm&release=264.0.0&type=5)**  
    Use the multi-fund transaction objects to create and move funds allocated for promotions or payments.
- **[Main Objects in Claims](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_claims_key_objects.htm&release=264.0.0&type=5)**  
    Claims represent the value retailers expect as compensation for tactics. To facilitate clearing of the payments within Trade Promotion Management(TPM), Claims integrates with Accounts Receivable (A/R) and Accounts Payable (A/P).
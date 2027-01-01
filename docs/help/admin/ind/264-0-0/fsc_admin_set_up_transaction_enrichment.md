---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd90ace6e5a22a11db4cc0f9e34e4cd678f40786558c05408d483ea6944e2cbe
title: Transaction Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_transaction_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4af9c45fcffbccc09525adad191885d5e2b3846fc2a86fb01170ed9aa354e7b
description: Facilitate the resolution of transaction disputes by enhancing transaction details through transaction enrichment. Enrichment provides additional information related to a transaction, such as merchant name, logo, and URL. By showing additional information during dispute intake, you can help your customers recall the details about the transactions they're disputing. If the enrichment providers publish an API, you can set up transaction enrichment through dispute intake Omniscript, business rules, and integration with any enrichment provider.
products:
  - Financial Services
release: "264"
---
# Transaction Enrichment

Facilitate the resolution of transaction disputes by enhancing transaction details through transaction enrichment. Enrichment provides additional information related to a transaction, such as merchant name, logo, and URL. By showing additional information during dispute intake, you can help your customers recall the details about the transactions they're disputing. If the enrichment providers publish an API, you can set up transaction enrichment through dispute intake Omniscript, business rules, and integration with any enrichment provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Set Up Mastercard Transaction Enrichment](https://help.salesforce.com/s/articleView?id=ind.set_up_transaction_enrichment_with_ethoca_provider.htm&release=264.0.0&type=5)**  
    Show rich merchant details for Mastercard transactions by integrating Transaction Dispute Management with Ethoca Consumer Clarity™. This integration provides cardholders with clear, recognizable information from the merchant to add valuable context to their transaction history.
- **[Determine Transaction Enrichment Providers by Using Business Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_define_a_decision_matrix_and_set_up_an_expression_set.htm&release=264.0.0&type=5)**  
    Automate the selection of transaction enrichment providers by using business rules. Configure a decision matrix to define the transactions eligible for enrichment and an expression set to determine the correct provider.
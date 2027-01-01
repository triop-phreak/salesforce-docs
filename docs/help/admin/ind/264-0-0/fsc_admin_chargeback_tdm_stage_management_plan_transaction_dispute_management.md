---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a20d6df3f3442a54ffe69844999eb0466dd949b46018437375706acec1fc9b70
title: Stage Management Plan for Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_stage_management_plan_transaction_dispute_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_stage_management_plan_transaction_dispute_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aea2ec03282f64352bfea87c24fa49ddd4634161db44bb5b5d890dad7c2400b
description: Use Stage Management to set up a smooth and efficient process for resolving transaction disputes in each stage of the dispute lifecycle.
products:
  - Financial Services
release: "264"
---
# Stage Management Plan for Transaction Disputes

Use Stage Management to set up a smooth and efficient process for resolving transaction disputes in each stage of the dispute lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Create Stage Assignment Rules for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_create_stg_assignment_rules_mastercard_trxn_dspt.htm&release=264.0.0&type=5)**  
    Automate the progression of a disputed Mastercard transaction through its required lifecycle. Deploy the standard stage definition template to make sure that every disputed transaction adheres to the specific state transitions mandated by the payment network.
- **[Create a Stage Definition for Mastercard Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_create_stg_def_mastercard_trxnn_dspt.htm&release=264.0.0&type=5)**  
    Apply the Mastercard-specific workflow whenever a transaction dispute originates from this payment network. Setting up an assignment rule criteria prevent dispute processing errors by matching the correct stage definition to the transaction network type.
- **[Create a Stage Definition for Visa Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_create_stg_def_for_visa_trxn_disputes.htm&release=264.0.0&type=5)**  
    Automate the progression of a disputed Visa transaction through its required lifecycle. Deploy the standard stage definition template to make sure that every disputed transaction adheres to the specific state transitions mandated by the payment network.
- **[Configure Stage Assignment Rules for Visa Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_config_stg_assign_rules_visa_trxn_dspt.htm&release=264.0.0&type=5)**  
    Apply the Visa-specific workflow whenever a transaction dispute originates from this payment network. Setting up an assignment rule criteria prevent dispute processing errors by matching the correct stage definition to the transaction network type.
- **[Example: Stage Management Plan for Mastercard Transaction Dispute Resolution](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_example_stage_management_plan_initiating_chargeback_reviewing_second_presentment.htm&release=264.0.0&type=5)**  
    Managing the lifecycle of a chargeback process can be complex without a structured system to track the progress and status changes. Use Stage Management to define the stages in a chargeback process. Then, define the transition criteria for the chargeback process to move from one stage to another, and add the steps to be performed when the chargeback process moves to a particular stage.
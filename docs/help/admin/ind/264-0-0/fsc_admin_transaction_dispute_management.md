---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e8ee4fc4069786efe4cc90f3f72fcad0a695d5b7a2b7848c31bf7dd78937bb0
title: Transaction Dispute Management for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_transaction_dispute_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_transaction_dispute_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7a654946c928075ecb476be5036dd17d2eeafb14ee1a8ef28bc2cfbf1ade337
description: Use Transaction Dispute Management to process disputes for credit cards, debit cards, and Automated Clearing House (ACH) transactions. Manage the entire dispute lifecycle, from initial intake to final resolution by integrating with payment networks.
products:
  - Financial Services
release: "264"
---
# Transaction Dispute Management for Financial Services Cloud

Use Transaction Dispute Management to process disputes for credit cards, debit cards, and Automated Clearing House (ACH) transactions. Manage the entire dispute lifecycle, from initial intake to final resolution by integrating with payment networks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Transaction Dispute Management Key Benefits

- Deflect non-qualifying disputes early by presenting clear merchant details, such as merchant name, logo, and URL.
- Capture the complete dispute details for a transaction by using a guided intake form that automatically shows specific assessment questions for each dispute reason.
- Reduce the dispute processing time by integrating directly with payment networks for real-time evidence submission and status tracking.
- Automate routine communications and data entry by using generative AI and prebuilt prompt templates.

## Transaction Dispute Management Data Model

![Data Model Diagram for Transaction Dispute Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/txn_dispute_data_model.png)

Watch this video to understand how to streamline dispute resolution, enhance customer satisfaction, and optimize operational efficiency for retail banks.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/play_btn.png) Get to Know Transaction Dispute Management for Financial Services Cloud](https://salesforce.vidyard.com/watch/CpyxY44JtqyZDEVKDCuzFw).

- **[Learn About Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_learn_tdm.htm&release=264.0.0&type=5)**  
    Transaction Dispute Management organizes the dispute resolution process into three operational phases: intake, enrichment, and resolution. Understand these phases to plan your configuration and integration strategies.
- **[Transaction Dispute Management Glossary of Terms](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_transaction_dispute_management_glossary.htm&release=264.0.0&type=5)**  
    Collection of terms from a real-world example of a concert ticket purchase to equip you with the vocabulary to navigate Transaction Dispute Management.
- **[Transaction Dispute Management Setup and Configuration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_transaction_dispute_management.htm&release=264.0.0&type=5)**  
    Setting up Transaction Dispute Management transforms your Salesforce instance into a unified workspace for resolving financial disputes. To configure Transaction Dispute Management, enable permissions, define the data model, and establish connections with external systems.
- **[Dispute Request Picklist Values](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_dispute_reqst_picklist_values.htm&release=264.0.0&type=5)**  
    To configure Transaction Dispute Management, make sure that your Salesforce org contains the standard and network-specific picklist values. Add these values to the corresponding objects and fields during setup.
- **[Dispute Intake OmniScript Components](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_dispute_intake_omniscript_components.htm&release=264.0.0&type=5)**  
    You can customize the dispute intake OmniScript to suit your business needs.
- **[Sample Dispute Reason Codes and Subcodes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_sample_dispute_reason_codes_and_subcodes.htm&release=264.0.0&type=5)**  
    Reason codes and subcodes are essential for managing transaction disputes effectively throughout the various phases of a dispute lifecycle. Use these codes to categorize disputes, streamline the initial capture process, guide the dispute process, and ensure consistency and clarity for all stakeholders involved in dispute resolution.
- **[Working with Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_work_with_trxn_dspt_mgmt.htm&release=264.0.0&type=5)**  
    Guide service representatives and dispute specialists through the operational workflow of transaction disputes, from initial submission to final resolution. Capture dispute details effectively and use integrated tools to generate timely responses at key stages of the dispute lifecycle.
- **[Transaction Dispute Management as a Self-Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_transaction_dispute_management_as_a_self_service_process.htm&release=264.0.0&type=5)**  
    Capture customer requests for transaction disputes through a self-service channel.
- **[Transaction Dispute Management Solution](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_solution.htm&release=264.0.0&type=5)**  
    Explore features for resolving financial transaction disputes end to end with Transaction Dispute Management Solution. This solution deploys preconfigured features and sample data so you can get hands-on experience with minimal manual setup.
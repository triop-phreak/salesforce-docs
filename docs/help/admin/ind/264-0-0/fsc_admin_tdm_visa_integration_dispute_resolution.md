---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5d63daf09f5d7f598e8fc7b20f2230362ed1f152a2b02a2c8912d770fb3fd68
title: Visa Integration for Dispute Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_visa_integration_dispute_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_visa_integration_dispute_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f5b4eef5eef58c3dc04630aa01345f3ac0c648e1d7428bc1ff5a150cf770074
description: Manage the full dispute lifecycle directly within Salesforce by integrating Transaction Dispute Management with Visa Resolve Online (VROL). This integration automates the exchange of dispute details, evidence, and case statuses for all stages, such as initial submission, pre-arbitration, arbitration, and appeal. Use prebuilt flows, Omniscripts, integration definitions, and Stage Management to create the end-to-end workflow.
products:
  - Financial Services
release: "264"
---
# Visa Integration for Dispute Resolution

Manage the full dispute lifecycle directly within Salesforce by integrating Transaction Dispute Management with Visa Resolve Online (VROL). This integration automates the exchange of dispute details, evidence, and case statuses for all stages, such as initial submission, pre-arbitration, arbitration, and appeal. Use prebuilt flows, Omniscripts, integration definitions, and Stage Management to create the end-to-end workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The portions of the Services and features branded as Visa Resolve Online (VROL) are Non-SFDC Applications and, when enabled, are subject to additional terms and conditions as further described in the applicable Notices and License Information ("NLI") of the [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

## Dispute Flows for Visa Transactions

Transaction Dispute Management processes disputes for Visa transactions through two distinct pathways or flows: the allocation flow and the collaboration flow. The dispute reason selected during the intake process determines whether the dispute follows the allocation flow or the collaboration flow. The specific flow determines if financial liability is assigned immediately or deferred.

- Allocation Flow: The allocation flow is used for disputes, such as as fraud and authorization issues. In this flow, Visa’s automated rules immediately assign liability to either the issuer or the acquirer.
- Collaboration Flow: The collaboration flow is used for disputes, such as consumer disputes and processing errors. In this flow, the merchant is given an opportunity to resolve the issue or provide evidence before any funds are withdrawn.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Visa Resolve Online (VROL) uses the term dispute for all claims. However, in Transaction Dispute Management, you track these disputes by using the Dispute Item Chargeback object. You may see the term chargeback in the Salesforce user interface when processing what Visa classifies as a dispute.

## Comparison of Dispute Flows for Visa Transactions

Use this table to understand the differences between the allocation flow and the collaboration flow.

    
| Flow | Primary Use Case | Financial Liability | Merchant Role | Challenging a Decision |
| --- | --- | --- | --- | --- |
| Allocation Flow | Used for disputes related to fraud and authorization issues. | Immediate. Funds move when the dispute is allocated. | Notified of the outcome after the decision. | Merchant uses pre-arbitration to reverse the allocation. |
| Collaboration Flow | Used for disputes related to merchandise, services, and processing errors. | Deferred. A pending request is created. No funds move until the issuer reviews the merchant's response. | Invited to collaborate before a chargeback occurs. | Merchant provides a dispute response first. If that fails, they use pre-arbitration. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Before configuring Visa integration, make sure that the Visa Resolve Online (VROL) Integration setting is enabled in your Salesforce org. This setting is required for both Visa transaction enrichment during dispute intake and chargeback processing. See [Enable Visa Resolve Online (VROL) Integration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_enable_vrol_integration.htm&release=264.0.0&type=5 "Enable the integration of Transaction Dispute Management with Visa to enrich Visa transactions data in the dispute intake form and to process Visa chargebacks.").

- **[Visa Transaction Dispute Stages and Statuses](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_visa_trxn_dspt_stages_statuses.htm&release=264.0.0&type=5)**  
    To ensure visibility throughout the dispute resolution process, map the stages of a dispute to the specific statuses found in Transaction Dispute Management and Visa Resolve Online (VROL).
- **[Configure Certificates for Visa Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_cnfgr_certi_visa_trxn_dspt.htm&release=264.0.0&type=5)**  
    Establish a trusted relationship with the Visa network to authorize your API requests for transaction disputes. This mutual authentication configuration safeguards your integration and makes sure that only verified and trusted systems exchange sensitive dispute data.
- **[Configure Secure Access to Visa Resolve Online](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_cnfgr_secure_access_to_vrol.htm&release=264.0.0&type=5)**  
    Exchange settlement and transaction data securely between Salesforce and Visa Resolve Online (VROL). This configuration establishes the authenticated handshake required to authorize every settlement request and transaction inquiry so that your connection with the payment network remains uninterrupted.
- **[Set Up Integration Definitions for Visa Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_set_up_intgrtn_def_for_visa_trxn_disputes.htm&release=264.0.0&type=5)**  
    Automate the exchange of dispute data across the full dispute lifecycle by establishing a connection between Salesforce and Visa Resolve Online (VROL). Use the VisaDisputeManagement template to create integration definitions that map the specific API operations required for transaction inquiries, dispute submissions, arbitration, and appeals.
- **[Integration Definitions for Visa Transaction Disputes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdb_integ_def_visa_trxn_disputes.htm&release=264.0.0&type=5)**  
    Review the provider operation names required to create integration definitions for each stage of the Visa dispute lifecycle.
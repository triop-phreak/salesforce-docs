---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faba34bb336ecdadab382c5237aaed1d587f9ecb3d584d19e1f62bbab244afef
title: Banking Service Customer Assistance Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a294c241fd5a7b92607d2a21655e9586efb0210c5f524803b35470dddbedbdb
description: A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Service Customer Assistance agent contains a library of standard subagents designed to capture service process requests from customers.
products:
  - Financial Services
release: "264"
---
# Banking Service Customer Assistance Subagent Reference

A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Service Customer Assistance agent contains a library of standard subagents designed to capture service process requests from customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Subagent: Address Update Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_addr_updt.htm&release=264.0.0&type=5)**  
    Interacts with the customer to update addresses for their accounts and financial accounts. The subagent identifies the customer, displays available addresses for selection, gathers new address details, and creates a case for the update.
- **[Subagent: Card Lock Management Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_crd_lck_mgmt.htm&release=264.0.0&type=5)**  
    Temporarily locks (freezes) or unlocks (reactivates) a card. This subagent retrieves customer cards, validates their current status to ensure eligibility, captures the reason for locking, and creates a case to process the request. However, this subagent doesn’t handle permanent blocks or replacements for lost or stolen cards.
- **[Subagent: Card Settings Management Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_crd_settings.htm&release=264.0.0&type=5)**  
    Enable the Agentforce agent to help a customer control how and where a card is used, such as enabling or disabling international payments. This subagent collects card details and settings from the customer to update, and creates a case for the update.
- **[Subagent: Card PIN Management Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_crd_pin.htm&release=264.0.0&type=5)**  
    The subagent securely resets a customer’s card PIN by guiding the Agentforce service agent through necessary security checks based on the reason for the reset (e.g., reviewing transactions or configuring card controls for new cards) before creating a case for the request.
- **[Subagent: Card Activation Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_crd_activation.htm&release=264.0.0&type=5)**  
    Activate a customer’s card and manage their domestic or international card usage settings by guiding the Agentforce service agent through the process.
- **[Subagent: Billing Cycle Management Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_blng_cycle.htm&release=264.0.0&type=5)**  
    Guide the Agentforce agent in processing a customer’s request to change the billing date for a selected credit card. The subagent assists the customer in choosing the correct card and setting a new, valid billing date, clearly explaining the effects, including any disclaimers about interest charges, before creating a case to complete the request.
- **[Subagent: Checkbook Order Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_chkbk_order.htm&release=264.0.0&type=5)**  
    The subagent processes a customer’s request for a new checkbook by allowing the Agentforce agent to specify the number of check leaves needed and the preferred delivery method.
- **[Subagent: Check Payment Cancellation Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_chk_pmt_cancel.htm&release=264.0.0&type=5)**  
    The subagent assists the Agentforce agent in fulfilling a customer’s request to stop a single check or series of check payments associated with their Financial Account.
- **[Subagent: Check Number Inquiry Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_chk_inquiry.htm&release=264.0.0&type=5)**  
    Enable the Agentforce agent to help customers select a financial account and inquire about the status, issue date, and clearing details of a specific check.
- **[Subagent: Fee Reversal Request (Beta)](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_fee_rvrsl.htm&release=264.0.0&type=5)**  
    Reverses fees charged to financial accounts, such as maintenance, overdraft, and service fees. The Fee Reversal Request (beta) subagent retrieves customer account details, displays relevant transactions for selection, and submits the reversal request.
- **[Subagent: Financial Account Balances Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_balances.htm&release=264.0.0&type=5)**  
    Retrieves the account balance details associated with a specific financial account for customers.
- **[Subagent: Financial Account Statement Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_stmt.htm&release=264.0.0&type=5)**  
    Helps customers request copies of their checking or savings account statements. Collects details such as the selected account, statement period (predefined or custom dates), and delivery method (Email or Post). Confirms all details of the request and creates a case for fulfillment.
- **[Subagent: Financial Account Transactions Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_trnstn.htm&release=264.0.0&type=5)**  
    Retrieves all financial account transactions associated with a specific financial account for customers.
- **[Subagent: Transaction Dispute Intake Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_trnsx_dispute.htm&release=264.0.0&type=5)**  
    Facilitate the official process for a customer to challenge an incorrect, fraudulent, or unauthorized charge on their account. The subagent collects transaction details and creates a dispute case for review.
- **[Subagent: Funds Transfer to Own Account Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_funds_transfer.htm&release=264.0.0&type=5)**  
    Initiates one-time or recurring transfers between internal and external accounts, including loan and credit card payments. This subagent retrieves eligible accounts, validates for restraints, and creates a case for a service rep to process the transaction.
- **[Subagent: Standing Instruction Management Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_stnd_instr.htm&release=264.0.0&type=5)**  
    Manage a customer’s standing instructions by allowing the Agentforce service agent to set up new instructions with schedule details, update existing payment frequencies, or cancel recurring transactions.
- **[Subagent: Loan Payoff Statement Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_loan_payoff.htm&release=264.0.0&type=5)**  
    Capture a customer’s request for a loan payoff statement, showing the exact amount needed to pay off their loan on a specific date. The subagent collects details such as the selected loan account, future payoff date, and delivery method (Email or Post), confirms all details, creates a case to fulfill the request, and then shares the case number with the customer.
- **[Subagent: Travel Notification Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_travel_notif.htm&release=264.0.0&type=5)**  
    Record a customer’s travel plans to ensure uninterrupted access to their banking services. The subagent collects travel details (dates, destinations, contact information) and creates relevant cases for seamless service.
- **[Subagent: Report and Replace a Card Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_report_card.htm&release=264.0.0&type=5)**  
    Enable the Agentforce service agent to process a customer’s request to report a lost, stolen, destroyed, or captured credit or debit card to prevent unauthorized use and manage replacement requests. This subagent retrieves customer card details, creates a case to permanently block the card, and orders a replacement. This subagent handles permanent closures rather than temporary locks.
- **[Subagent: Complaint Intake Request](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_complnt_intk_req.htm&release=264.0.0&type=5)**  
    Helps customers submit complaints about products and services. Guides the customer to provide necessary information to create the complaint case request.
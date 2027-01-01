---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9620a258aefeb3ba7658a9180cb5659ad92af275b01b629430a429a0748348f
title: Banking Service Employee Assistance Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topics_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topics_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93dd7dc6e281a6740aa94f341a0c18d5db628afd786fa89843d9a127bd33013c
description: A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Service Employee Assistance agent contains a library of standard subagents designed for service reps to capture service process requests.
products:
  - Financial Services
release: "264"
---
# Banking Service Employee Assistance Subagent Reference

A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Service Employee Assistance agent contains a library of standard subagents designed for service reps to capture service process requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

- **[Subagent: Address Update](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_addr_update.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to update their account-related and financial account-related addresses. The Address Update subagent retrieves all addresses associated with the customer, prompts the user to select one, gathers the new address details, and creates a case for the update.
- **[Subagent: Billing Cycle Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_bllng_cycle_mgmt.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests for change in the billing date of a selected credit card. Guides the user choose the card and set a new, valid billing date. Clearly explains the effects of this change, including any disclaimers about interest charges or changes to the billing cycle, before creating a case to complete the request.a loan payoff statement for a specific loan account.
- **[Subagent: Card Lock Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_card_lck_mgmt.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to lock or unlock their credit or debit cards. Guides the user to take relevant actions based on situation such as reporting a lost card, reviewing recent transactions, or setting a travel notice. Confirms all details of the request and creates a case for fulfillment.
- **[Subagent: Card Activation](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_crd_activation.htm&release=264.0.0&type=5)**  
    Helps service reps raise a request to activate a customer's card and configure their domestic and international usage settings.
- **[Subagent: Card PIN Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_crd_pin_mgmt.htm&release=264.0.0&type=5)**  
    Helps service reps securely reset customer card PINs. Guides the service reps through necessary security checks based on reason for the reset, such as reviewing transactions for security concerns, or configuring other card controls for new cards, before creating a case for the request.
- **[Subagent: Card Settings Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_mng_card_setting.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to enable domestic or international card settings.
- **[Subagent: Checkbook Order](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_checkbook_order.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to order a new checkbook by specifying the number of check leaves needed and the preferred delivery method. The Checkbook Order subagent retrieves all financial accounts associated with the customer, gathers details for the new checkbook, and creates a case for the checkbook request.
- **[Subagent: Check Number Inquiry](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_chk_inquiry.htm&release=264.0.0&type=5)**  
    Helps service reps resolve customer queries regarding the status, issue date, and processing details of an issued check.
- **[Subagent: Checkbook Payment Cancellation](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_check_payment_stop.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to stop a check payment or a series of check payments from their financial account before the checks are processed. The Checkbook Payment Cancellation subagent retrieves all financial accounts associated with the customer, gathers details on the check payments to be stopped, and creates a case for the stop check payment.
- **[Subagent: Fee Reversal](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_fee_reversal.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to reverse various types of fees on their financial accounts, such as maintenance fees, overdraft fees, and other service-related fees. The Fee Reversal subagent collects financial account details, displays all relevant fee transactions, and prompts the user to select the specific transaction to create a case for reversal.
- **[Subagent: Financial Account Balances](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_fin_acc_balances.htm&release=264.0.0&type=5)**  
    The Financial Account Balances subagent retrieves the financial account balances associated with a specific financial account.
- **[Subagent: Financial Account Statement](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_fin_acct_stmt.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to order copies of their checking or savings account statements. Collects details such as the selected account, statement period (predefined or custom dates), and delivery method (Email or Post). Confirms all details of the request and creates a case for fulfillment.
- **[Subagent: Financial Account Transactions](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_fin_acc_transactions.htm&release=264.0.0&type=5)**  
    The Financial Account Transactions subagent retrieves all financial account transactions associated with a specific financial account.
- **[Subagent: Funds Transfer to Own Account](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_funds_transfer_own.htm&release=264.0.0&type=5)**  
    Assists service reps in capturing client requests to set up fund transfers between their financial accounts. This service supports transfers between internal-to-internal accounts, external-to-internal accounts, and internal-to-external accounts, including Own Account Transfers, Loan Payments, and Credit Card Payments. The Funds Transfer to Own Account subagent retrieves all financial accounts associated with the customer, checks for any account restraints, and prompts the user to select the transfer type. The subagent then gathers the required details and creates a case for funds transfer.
- **[Subagent: Loan Payoff Statement](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_loan_payoff_stmt.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests for a loan payoff statement for a specific loan account. Collects details such as the selected loan account, future payoff date, and delivery method (Email or Post). Confirms all details and creates a case to fulfill the request.
- **[Subagent: Payment Deferral](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_pmt_deferral.htm&release=264.0.0&type=5)**  
    Helps service reps assist customers who want to defer recurring financial account payments. Captures deferral terms, checks eligibility, and creates a case after consent. Does not handle tasks unrelated to payment deferment or financial assistance.
- **[Subagent: Payment Due Date Modification](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_pmt_due_date.htm&release=264.0.0&type=5)**  
    Handles requests on modifying the due date for customers' recurring financial account payments. Captures new payment terms, checks eligibility, and creates a case for the due date modification request.
- **[Subagent: Report and Replace a Card](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_report_card.htm&release=264.0.0&type=5)**  
    Helps service reps raise a request to report a lost, stolen, destroyed, or captured credit or debit card to prevent unauthorized use, and manage replacement requests. This topic retrieves customer card details and creates a case to permanently block the card and order a replacement. Handles permanent closures rather than temporary locks.
- **[Subagent: Standing Instruction Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_stnd_instr.htm&release=264.0.0&type=5)**  
    Helps service reps raise a request to configure new standing instructions, update existing payment schedules, or process cancellations.
- **[Subagent: Transaction Dispute Intake](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_trnsx_dispute.htm&release=264.0.0&type=5)**  
    Guides service reps through the financial transaction dispute process. Capture essential details like reason codes, display merchant insights, and support optional questionnaires to submit claims efficiently.
- **[Subagent: Travel Notification](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_travel_notify_card.htm&release=264.0.0&type=5)**  
    Assists service reps capture client requests to notify the bank of their travel plans. Collects travel details (dates, destinations, and contact information) and creates a case for the travel notification.
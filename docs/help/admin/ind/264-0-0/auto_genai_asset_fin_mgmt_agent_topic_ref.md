---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a4d86f492b1d25ef275293c36d9d57fdf41603420ba5d3c263d9293ded5d2f6
title: Asset Finance Management Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_asset_fin_mgmt_agent_topic_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_agent_topic_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc56caf269c644fae715e2468b41c74a029e5ef72f465c738f2bd45bc1bbd35d
description: A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions.
products:
  - Automotive
release: "264"
---
# Asset Finance Management Subagent Reference

A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

- **[Subagent: Automotive Payment Deferral](https://help.salesforce.com/s/articleView?id=ind.auto_genai_payment_def_user_topic.htm&release=264.0.0&type=5)**  
    Customer support reps, account managers, and financial advisors can use the Automotive Payment Deferral subagent to defer recurring loan or lease payments on behalf of customers. Agentforce helps to capture the new terms for the loan or lease payments and check a customer’s eligibility for the deferral request. If eligible, a case is created for the request based on the new terms after the customer gives their consent.
- **[Subagent: Automotive Payment Due Date Modification](https://help.salesforce.com/s/articleView?id=ind.auto_genai_payment_due_date_user_topic.htm&release=264.0.0&type=5)**  
    Customer support reps, account managers, and financial advisors can use the Automotive Payment Due Date Modification subagent to modify the due date for recurring loan or lease payments on behalf of customers. Agentforce helps to capture the new terms for the loan or lease payments and check a customer’s eligibility for the due date modification request. If eligible, a case is created for the request based on the new terms after the customer gives their consent.
- **[Subagent: Transfer Funds to Own Account](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fund_transfer_user_topic.htm&release=264.0.0&type=5)**  
    The Funds Transfer to Own Account subagent retrieves all financial accounts associated with the customer, checks for any account restraints, and prompts the user to select the transfer type. The subagent then gathers the required details and creates a case for funds transfer.
- **[Subagent: Address Update](https://help.salesforce.com/s/articleView?id=ind.auto_genai_address_update_user_topic.htm&release=264.0.0&type=5)**  
    The Address Update subagent retrieves all addresses associated with the customer, prompts the user to select one, gathers the new address details, and creates a case for the update.
- **[Subagent: Fee Reversal](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fee_reversal_user_topic.htm&release=264.0.0&type=5)**  
    The Fee Reversal subagent collects financial account details, displays all relevant fee transactions, and prompts the user to select the specific transaction to create a case for reversal.
- **[Subagent: Request Loan Payoff Statement](https://help.salesforce.com/s/articleView?id=ind.auto_genai_loan_payoff_user_topic.htm&release=264.0.0&type=5)**  
    The Request Loan Payoff Statement subagent collects details such as the selected loan account, future payoff date, and delivery method. Confirms all details and creates a case to fulfill the request.
- **[Subagent: Financial Account Balances](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fin_acc_balances_user_topic.htm&release=264.0.0&type=5)**  
    The Financial Account Balances subagent retrieves the financial account balances associated with a specific financial account.
- **[Subagent: Financial Account Transactions](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fin_acc_transactions_user_topic.htm&release=264.0.0&type=5)**  
    The Financial Account Transactions subagent retrieves all financial account transactions associated with a specific financial account.
- **[Subagent: Financial Account Statement](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fin_acc_statement_user_topic.htm&release=264.0.0&type=5)**  
    The Financial Account Statement subagent requests to order copies of customers' loan or lease account statements.
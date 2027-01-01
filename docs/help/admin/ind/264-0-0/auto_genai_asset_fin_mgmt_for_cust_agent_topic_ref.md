---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476e490f4986fdeb2b8d0fb462be7cab7daca40c0dbfcbd336950497dbf075db
title: Asset Finance Management for Customers Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_asset_fin_mgmt_for_cust_agent_topic_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_agent_topic_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f7292d7e317177e039329baf8e535e727191d5b136fa0a3b3abc5772cd293ad
description: A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions.
products:
  - Automotive
release: "264"
---
# Asset Finance Management for Customers Subagent Reference

A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

- **[Subagent: Address Update Request](https://help.salesforce.com/s/articleView?id=ind.auto_genai_address_update_user_topic_for_cust.htm&release=264.0.0&type=5)**  
    The Address Update subagent retrieves all addresses associated with the customer, prompts the user to select one, gathers the new address details, and creates a case for the update.
- **[Subagent: Fee Reversal Request](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fee_reversal_user_topic_for_cust.htm&release=264.0.0&type=5)**  
    The Fee Reversal subagent collects financial account details, displays all relevant fee transactions, and prompts the user to select the specific transaction to create a case for reversal.
- **[Subagent: Financial Account Balances Request](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fin_acc_balances_user_topic_for_cust.htm&release=264.0.0&type=5)**  
    The Financial Account Balances subagent retrieves the financial account balances associated with a specific financial account.
- **[Subagent: Financial Account Transactions Request](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fin_acc_transactions_user_topic_for_cust.htm&release=264.0.0&type=5)**  
    The Financial Account Transactions subagent retrieves all financial account transactions associated with a specific financial account.
- **[Subagent: Financial Account Statement Request](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fin_acc_statement_user_topic_for_cust.htm&release=264.0.0&type=5)**  
    The Financial Account Statement subagent requests to order copies of customers' loan or lease account statements.
- **[Subagent: Funds Transfer To Own Account Request](https://help.salesforce.com/s/articleView?id=ind.auto_genai_fund_transfer_user_topic_for_cust.htm&release=264.0.0&type=5)**  
    The Funds Transfer to Own Account subagent retrieves all financial accounts associated with the customer, checks for any account restraints, and prompts the user to select the transfer type. The subagent then gathers the required details and creates a case for funds transfer.
- **[Subagent: Request Loan Payoff Statement Request](https://help.salesforce.com/s/articleView?id=ind.auto_genai_loan_payoff_user_topic_for_cust.htm&release=264.0.0&type=5)**  
    The Request Loan Payoff Statement subagent collects details such as the selected loan account, future payoff date, and delivery method. Confirms all details and creates a case to fulfill the request.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a895c309f619e3061477869ed9785549fe60792635444d2f2591a78e6f2f938
title: Standard Approval Workflow for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_approval_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_approval_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0b8f710cbc2cef52aa79fe87d263ad86384e7b2df5d361488d35b7cdceb18a0
description: A contract approval workflow routes draft contracts to internal stakeholders for review. The workflow triggers when a user selects Submit for Approval and sends email notifications to the configured approvers.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Standard Approval Workflow for Salesforce Contracts

A contract approval workflow routes draft contracts to internal stakeholders for review. The workflow triggers when a user selects Submit for Approval and sends email notifications to the configured approvers.

This section details the sample configurations for a contract approval workflow to trigger and complete successfully.

To set up a contract approval process for your contract state model, you must create a contract approval process. You must then define the field update settings for final approval actions, final rejection actions, and recall actions. The contract approval process setup makes sure that the contract status reflects the defined action when the contract is approved, rejected, or recalled.

Here’s a list of minimum configurations that must be set up for a contract approval process:

Approval Steps

The approval steps define the approvers who all get the approval request.

Final Approval Actions

Once the contract is approved, you must define the next action. Here, the contract is set up to move to Negotiating status.

Final Rejection Actions

After the contract is rejected, you must define the next action. Here, the contract is set up to move to Rejected status.

Recall Actions

After the contract is sent for internal approval; you can recall the approval request to change the draft contract. Here, the contract is set up to move to Draft status.

- **[Define a Contract Approval Process](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_a_contract_approval_process_name.htm&release=264.0.0&type=5)**  
    Create a contract approval process that integrates with your contract state model. The approval process controls what happens to the contract status when a contract is approved, rejected, or recalled.
- **[Set Up Approval Process Detail Page For Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_approval_process_detail_page.htm&release=264.0.0&type=5)**  
    After you create a contract approval process, define at least one approval step before you can activate it. The approval step specifies who receives the approval request and how the contract status changes on approval, rejection, or recall.
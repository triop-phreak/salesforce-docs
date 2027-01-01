---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12e2847275e1be52302bae82a214883f856bc498a0e27110e85acbb368a5aa7d
title: "Optional: Set Up Contract Approval Workflow"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_contract_approval_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_contract_approval_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30494d9a988146342d382ba8655b3f9ec9f27bd8e6934531e9ff211f700e8746
description: You must set up a contract approval workflow so that you can send your draft contract to your internal stakeholders such as managers, and the legal team for review.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Optional: Set Up Contract Approval Workflow

You must set up a contract approval workflow so that you can send your draft contract to your internal stakeholders such as managers, and the legal team for review.

The approval workflow triggers when your contract is in a draft state and you click on Submit for Approval action. The Salesforce Contracts application verifies the list of approvers and automatically initiates the approval request notification via email based on configuration.

Here’s a sample configuration for a contract approval workflow to trigger and complete successfully. For more information, see [Contract Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_approval_workflow.htm&release=264.0.0&type=5 "A contract approval workflow routes draft contracts to internal stakeholders for review. The workflow triggers when a user selects Submit for Approval and sends email notifications to the configured approvers.").
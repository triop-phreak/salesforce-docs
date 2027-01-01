---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 130593d1f53959ee5b502130d6f3aa1178b5e5741b810a8239b4545ef5ff747c
title: Contract Approval Processes in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_approvals_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_approvals_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5740e66c83a78e4851f7da755c767e093dc90bd208664cb70f82661037de6b98
description: Salesforce Contracts supports two approval mechanisms, the advanced approvals and the standard Salesforce approval process. The standard approval process is the default and runs when advanced approval isn’t configured.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Approval Processes in Salesforce Contracts

Salesforce Contracts supports two approval mechanisms, the advanced approvals and the standard Salesforce approval process. The standard approval process is the default and runs when advanced approval isn’t configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The standard approval process uses predefined rules and approval steps to route contracts for approval. When you submit a contract for approval, Salesforce selects the approval mechanism based on the configuration.

Advanced Approvals uses flows to manage contract approvals. When you map an approval flow in Contract Type Config, the system runs the flow on submission. The flow identifies approvers, routes approvals, and updates contract status based on defined logic.

- If a flow is mapped in Contract Type Config, an advanced approvals process runs.
- If no flow is configured, the standard approval process runs.

- **[Standard Approval Workflow for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_approval_workflow.htm&release=264.0.0&type=5)**  
    A contract approval workflow routes draft contracts to internal stakeholders for review. The workflow triggers when a user selects Submit for Approval and sends email notifications to the configured approvers.
- **[Advanced Approval Workflow for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_aa_overview.htm&release=264.0.0&type=5)**  
    Use advanced approvals to manage contract review workflows by associating approval flows with contract types and controlling approval actions that update the contract lifecycle.
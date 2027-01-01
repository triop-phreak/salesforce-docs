---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e2a760c33eb3cfecf06e5fedc7cf33471f7d91046fa7b282e9908a7d8a8c138
title: Contract Lifecycle Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_generic_contract_lifecycle_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_generic_contract_lifecycle_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3901276c7f78fe1c3a17242080b4d1d07e65af7afb6c4734b747c06fb7a81205
description: Every contract moves through a series of stages from creation to activation. The default state model implements these stages as contract statuses with defined transitions between them.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Lifecycle Stages

Every contract moves through a series of stages from creation to activation. The default state model implements these stages as contract statuses with defined transitions between them.

The contract lifecycle has five core stages:

Contract Authoring

Create the contract, generate a document from a template, and manage versions.

Internal Approval

Route the contract to internal reviewers such as managers and legal for sign-off.

Negotiation

Negotiate terms and conditions with the customer. Revise the document as needed.

E-Signature

Send the final document for electronic signature via DocuSign.

Activation

Activate the contract after all parties sign, creating a legally binding agreement.

![The five contract lifecycle stages: Authoring, Internal Approval, Negotiation, E-Signature, and Activation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_genericcontractlifecycle.png)

## Sample Contract Lifecycle Walkthrough

Follow a contract through the default state model from Draft to Activated, including the decision points and alternative paths at each stage.

Each contract type can have a unique lifecycle. This walkthrough uses the default Contract Lifecycle Management state model.

![Decision flow for the default contract lifecycle, showing all states and transitions from Draft through Activated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_end_to_end_contract_lifecycle.png)

1. A contract starts in **Draft** status. The author creates the contract and generates a document from a template.
2. From Draft, two paths are available:
    
    - **Submit for Approval** moves the contract to **In Approval Process**. Go to step 3.
    - **Cancel Contract** moves the contract to **Canceled**. The lifecycle ends.
3. In **In Approval Process**, the outcome depends on the approver's decision:
    
    - Approved — status moves to **Negotiating**. Go to step 4.
    - Rejected — status moves to **Rejected**. The author can Re-draft (back to Draft) or Cancel.
    - Cancel Approval — status returns to **Draft**.
    - Cancel Contract — status moves to **Canceled**.
4. In **Negotiating** status, the author negotiates terms with the customer. When ready:
    
    - **Send for Signature** moves the contract to **Awaiting Signature**. Go to step 5.
    - **Re-draft Contract** returns the contract to **Draft**.
    - **Cancel Contract** moves the contract to **Canceled**.
5. In **Awaiting Signature** status, the contract is with the signer in DocuSign:
    
    - Signer signs — **Update Envelope Status** moves the contract to **Signed**. Go to step 6.
    - Signer declines — status moves to **Signature Declined**. The author can Re-draft or Cancel.
    - **Revoke Signature** returns the contract to **Negotiating**.
    - **Cancel Contract** moves the contract to **Canceled**.
6. In **Signed** status, click **Activate Contract** to move the contract to **Activated**.
7. After activation, **Terminate Contract** moves the contract to **Contract Terminated** if needed. Contracts can also move to **Contract Expired** when the end date passes.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08de858633476907f0ea7c3ba0af9c54337f221df4a0e79282282a1be8e9bda6
title: E-Signature Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_e-signature_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_e-signature_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e0b49866d580b3c9c7c2e1b7ffa44023e15cba3d4ecdbdf9bdc3e2bead0befa
description: Each e-signature action is available at a specific contract state and transitions the contract to the next state in the lifecycle.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# E-Signature Workflows

Each e-signature action is available at a specific contract state and transitions the contract to the next state in the lifecycle.

The following table shows the e-signature actions, the contract states where each action is available, and the resulting state transition.

    
| Product Action | Description | From Contract State | To Contract State | Workflow |
| --- | --- | --- | --- | --- |
| Send for Signature | Sends the latest contract document version to DocuSign and notifies recipients to review and sign. | Negotiating | Awaiting Signature | [Send Envelope flow](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_sending_a_contract_for_esignature.htm&release=264.0.0&type=5 "Salesforce Contracts renders Send Envelope flow when submitted for e-signature.") |
| Update Envelope Status | Queries DocuSign for the latest envelope status. If all recipients signed, the contract moves to Signed. If a recipient declined, the contract moves to Signature Declined. | Awaiting Signature | Signed or Signature Declined | [Update envelope status flow](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_updating_an_envelope_status.htm&release=264.0.0&type=5 "Salesforce Contracts renders Update Envelope Status flow when submitted for e-signature.") |
| Revoke Signature | Voids all DocuSign envelopes for the document and terminates the signing process. The document version is unlocked for further editing. | Awaiting Signature | Negotiating | [Revoke envelope flow](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_revoking_an_envelope_status.htm&release=264.0.0&type=5 "Salesforce Contracts renders Revoke Envelope Status flow when request for revoking e-signature.") |
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc70152b291399926057770d1994d0f99f78baeae7898314a54105fa3f9a6fe0
title: E-Signatures for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_e-signature_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_e-signature_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3eb2d8ed648c0d6245d2f9aa5967da2cfb408acc476d71bf2be341f5b8d72147
description: Finalize deals from anywhere with electronic signature (e-signature). E-signature integration lets business teams prepare, negotiate, manage, and sign contracts electronically instead of processing physical documents.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# E-Signatures for Salesforce Contracts

Finalize deals from anywhere with electronic signature (e-signature). E-signature integration lets business teams prepare, negotiate, manage, and sign contracts electronically instead of processing physical documents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note E-signature for Salesforce Contracts uses DocuSign. A DocuSign account is required in addition to your Salesforce Contracts license.

Signing contracts using e-signature is a key functionality for the Salesforce Contracts application. Once a contract has been accepted by all parties after negotiation, it’s time to sign the contract. While wet ink signatures make signing a lengthy process, electronic signatures are almost instantaneous.

Signers can create a secure and verifiable signature on any device, and use the signatures to digitally embed them to a specific location on the contract documents.

## Set Up E-Signature for Salesforce Contracts

To get started with e-signatures, follow these instructions.

- **[E-Signature Workflows](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_e-signature_workflows.htm&release=264.0.0&type=5)**  
    Each e-signature action is available at a specific contract state and transitions the contract to the next state in the lifecycle.
- **[Workflow for Submitting a Contract for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_submitting_a_contract_for_e-signature.htm&release=264.0.0&type=5)**  
    Salesforce Contracts is integrated with DocuSign to provide e-signatures. DocuSign manages the contract document signature flow.
- **[Workflow for Signing a Contract Via E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_sending_a_contract_for_esignature.htm&release=264.0.0&type=5)**  
    Salesforce Contracts renders Send Envelope flow when submitted for e-signature.
- **[Workflow for Updating an Envelope Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_updating_an_envelope_status.htm&release=264.0.0&type=5)**  
    Salesforce Contracts renders Update Envelope Status flow when submitted for e-signature.
- **[Workflow for Revoking an Envelope Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_revoking_an_envelope_status.htm&release=264.0.0&type=5)**  
    Salesforce Contracts renders Revoke Envelope Status flow when request for revoking e-signature.

#### See Also

- [Configure E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_e-signature.htm&type=5&language=en_US)
- [Workflow to Setup E-Signature for Contract Object](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_setup_esignature_for_contract_object.htm&type=5&language=en_US)
- [Workflow to Setup E-Signature for Standard and Custom Objects](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_setup_esignature_for_standard_and_custom_objects.htm&type=5&language=en_US)
- [Schedule a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_schedule_a_docusign_job_to_poll_for_document_signed_status.htm&type=5&language=en_US)
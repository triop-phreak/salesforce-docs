---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a831c3be84505f973a8c95616b11efacbc0d450de9f7356dbf64ebb1e48bf84
title: Workflow for Submitting a Contract for E-Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_for_submitting_a_contract_for_e-signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_submitting_a_contract_for_e-signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a03911cf216358bbc11a9943e50d0c30820313af6804c0cf78db42470ff05e7
description: Salesforce Contracts is integrated with DocuSign to provide e-signatures. DocuSign manages the contract document signature flow.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow for Submitting a Contract for E-Signature

Salesforce Contracts is integrated with DocuSign to provide e-signatures. DocuSign manages the contract document signature flow.

After DocuSign gathers the signatures, Salesforce Contracts syncs up with DocuSign servers and retrieves the signed contract document. Salesforce Contracts automatically attaches the signed contract document to the latest version of the contract.

When a contract document is sent for e-signatures, Salesforce Contracts notifies the recipients via email and can include a message. You can configure who the recipients are, where in the contract they sign, and the labels and other text used. Recipients are associated with Contacts.

A contract comes into effect when it's signed and executed. The Contract Status field indicates the current contract state, for example:

- Negotiating
- Awaiting Approval
- Signed
- Active
- Expired

E-Signature Workflow:

Send the contract for signing when all involved parties agree upon the terms and conditions after the negotiations. For information on e-signature APIs, see [E-signature Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_docgen_resources.htm).

- **[Submit a Contract for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_submit_a_contract_for_esignature.htm&release=264.0.0&type=5)**  
    DocuSign manages the contract document signature flow. Use the Send for Signature button to initiate the e-signature process.
- **[Add E-Signature Recipients](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_recipients.htm&release=264.0.0&type=5)**  
    The recipients are associated with the contacts. You can add the signers also by using Add Recipient.
- **[Insert DocuSign Signature Tags](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_insert_docusign_signature_tags.htm&release=264.0.0&type=5)**  
    You must insert the DocuSign signature tags directly into Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) file.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1ac561324f2ed446233183a2977d99ed0d7e810f0b7b5c8886c5871452f390f
title: Workflow for Signing a Contract Via E-Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_for_sending_a_contract_for_esignature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_for_sending_a_contract_for_esignature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2af0baa0c5905607faaeb3e4d90a7e48bec8e4bc8a68f92da236158b5fbfcc42
description: Salesforce Contracts renders Send Envelope flow when submitted for e-signature.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow for Signing a Contract Via E-Signature

Salesforce Contracts renders Send Envelope flow when submitted for e-signature.

When the contract is submitted for e-signature, it creates an envelope in DocuSign and returns the envelope id to Salesforce Contracts. Docusign sends a notification email to the recipient where they can access the document, and review or sign it. The contract state changes from ‘Negotiating’ to ‘Awaiting Signature’.

1. Review the DocuSign email.
    
    Open the email to review the document and agree to the signature disclosure to start the signing process.
2. Start the signing process.
    
    Once you are ready to sign the document after review, select the SIGN tag to verify and save your signature information. For details, see [Insert DocuSign Signature tags](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_insert_docusign_signature_tags.htm&release=264.0.0&type=5 "You must insert the DocuSign signature tags directly into Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) file.").
3. Confirm signing.
    
    You receive a notification stating your signature process is completed. The sender receives an email with the signed document.

For details, see [DocuSign e-signature: How to sign a document](https://support.docusign.com/s/articles/How-do-I-sign-a-DocuSign-document-Basic-Signing).
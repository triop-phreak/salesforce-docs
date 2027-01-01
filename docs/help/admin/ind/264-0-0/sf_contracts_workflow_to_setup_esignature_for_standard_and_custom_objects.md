---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 055717a04543c9fd8381340689d6c4b43d75a310ee42886b9e429e1c75270eb4
title: Workflow to Setup E-Signature for Standard and Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_to_setup_esignature_for_standard_and_custom_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_setup_esignature_for_standard_and_custom_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 734a467c7336b224138c6d3c9574ef8eabb30f1fae23eede602cafdb7e396de5
description: Send documents generated from a quote, order, opportunity, or other standard and custom objects for e-signature by using e-signature APIs. DocuSign integration and an active DocuSign account are required.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow to Setup E-Signature for Standard and Custom Objects

Send documents generated from a quote, order, opportunity, or other standard and custom objects for e-signature by using e-signature APIs. DocuSign integration and an active DocuSign account are required.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important In the Spring ‘23 release, you can only use e-signature APIs to send documents from standard and custom objects other than contract objects.

Salesforce Contracts uses DocuSign to support e-signatures. Using DocuSign, you can :

- Define DocuSign tags on a contract template and contract documents.
- Send a contract document for review and signatures.
- Track the signed contract document and update the contract record status.
- Accept the signed contract document online or by fax.
- Automatically invalidate a contract document that is pending signatures if a new contract document supersedes it.

System admin must enable these configurations to use DocuSign for standard and custom objects:

- **[Electronic Signature Envelope Configuration for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_electronic_signature_envelope_config.htm&release=264.0.0&type=5)**  
    Using the Electronic Signature Envelope Config the system admin can define the default reminders and expiry for the envelopes submitted for eSignature.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c876a7bede6271879dc9db125a475eae642cf088a18bce2b6aa419c871a99fcf
title: Workflow to Setup E-Signature for Contract Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_workflow_to_setup_esignature_for_contract_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_setup_esignature_for_contract_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1c91dc5451e1f1596933a06a435148459bc246f1ebd7b6b23c6964931d19a5b
description: Integrate DocuSign with Salesforce Contracts for users to be able to email a copy of the document to sign at the recipient’s convenience. DocuSign integration requires an active DocuSign account.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Workflow to Setup E-Signature for Contract Object

Integrate DocuSign with Salesforce Contracts for users to be able to email a copy of the document to sign at the recipient’s convenience. DocuSign integration requires an active DocuSign account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To send documents generated from standard and custom objects other than a contract, you use a different process. For details, see [Workflow to Setup E-Signature for Standard and Custom Objects](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_setup_esignature_for_standard_and_custom_objects.htm&release=264.0.0&type=5 "Send documents generated from a quote, order, opportunity, or other standard and custom objects for e-signature by using e-signature APIs. DocuSign integration and an active DocuSign account are required.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To customize envelope settings such as reminders, expiration, and recipient options, you can optionally configure an [Electronic Signature Envelope Config](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_electronic_signature_envelope_config.htm&release=264.0.0&type=5 "Using the Electronic Signature Envelope Config the system admin can define the default reminders and expiry for the envelopes submitted for eSignature.") after completing the required setup.

To use DocuSign for e-signature, complete the following setup steps in order. DocuSign integration requires an active DocuSign account.

- **[Permission Sets For DocuSign](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_sets_for_docusign.htm&release=264.0.0&type=5)**  
    The system admin must assign either the Contract Management (Salesforce Contracts) or DocGen permission set licenses to your user to send documents for e-signature. Non-Salesforce Contracts users must be assigned a DocGen license.
- **[Create an Auth Provider for DocuSign](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_auth_provider_for_docusign.htm&release=264.0.0&type=5)**  
    Add an Auth Provider credential for DocuSign in Salesforce to create a secure connection. Omnistudio uses these credentials to fetch document templates from DocuSign.
- **[Create a Named Credential for DocuSign](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_named_credential_for_docusign.htm&release=264.0.0&type=5)**  
    Add a Named Credential using auth provider information to create a secure connection. Omniscripts and Integration Procedures use these credentials to connect with DocuSign.
- **[Electronic Signature Configuration for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_esignature_configuration.htm&release=264.0.0&type=5)**  
    Using the Electronic Signature Configuration setup, the system admin must define the required configurations to support the e-signature APIs and UI.
- **[Default Contract Type Config Settings for E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_type_config_settings_for_e-signature.htm&release=264.0.0&type=5)**  
    Salesforce Contracts application provides a default set of signature settings for the contract such as defining the default reminders and expiry warnings for the envelopes submitted for e-signatures.
- **[Set Up the Remote Site for Salesforce Contracts E-Signature](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_the_remote_site.htm&release=264.0.0&type=5)**  
    To configure DocuSign to work with the Salesforce Contracts application, you must connect Salesforce to a DocuSign account. You set up the DocuSign remote site as one of the websites your Salesforce org can invoke.
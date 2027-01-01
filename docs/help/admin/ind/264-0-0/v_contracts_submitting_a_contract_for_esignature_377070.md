---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 009826c03f6b3ed037f20ce28fa0dcac050c846b19b05d18ba97d6830f455119
title: Submitting a Contract for eSignature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_submitting_a_contract_for_esignature_377070.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_submitting_a_contract_for_esignature_377070.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8a3699005e93e9752ad7e4449e883f4d88cb6048100f9d9eeb817153da58b38
description: DocuSign manages the contract document signature flow. After DocuSign gathers the signatures, DocuSign sends the signed contract document back. Vlocity CLM can automatically attach the signed contract document to the latest version of the contract. Vlocity CLM and DocuSign are integrated to use eSignatures.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Submitting a Contract for eSignature

DocuSign manages the contract document signature flow. After DocuSign gathers the signatures, DocuSign sends the signed contract document back. Vlocity CLM can automatically attach the signed contract document to the latest version of the contract. Vlocity CLM and DocuSign are integrated to use eSignatures.

When a contract document is available to send for eSignature, Vlocity CLM notifies the recipients, and can include a message. You can configure who the recipients are, where in the contract they sign, and the labels and other text used. Recipients are associated with Contacts.

A contract goes into effect when it is signed and executed. The **Contract Status** field indicates the current contract state, for example:

- negotiating
- finalizing
- awaiting approval
- signed
- active
- expired

Vlocity CLM is integrated with DocuSign. Contracts are sent to all parties using secure email. After all parties have signed, the contract state becomes Approved.

1. On the Contract record detail page, click **Send for eSignature**.
    
    ![Submit a contract for eSignature screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/submit_a_contract_for_esignature.jpg)
    
    The **eSignature Message** page opens.
    
    ![Signature message page screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/submit_a_contract_for_esignature_1.jpg)
2. Click **Add Recipients**.
    
    ![Recipients screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/submit_a_contract_for_esignature_2.jpg)
3. Enter the following information:
    
    - **Routing Order** is the sequence in which the messages are sent.
    - **Recipient Name** is the name of the recipient, which can be taken from contacts.
    - **Email** is the recipient’s email address, which can be taken from contacts.
    - The **Type** is the role that the DocuSign recipient plays. A user might be required to sign the document, or may just be copied on the message.
    - The **Signer Role** is based on the signer roles the contract administrator created in the DocuSign integration. For more information, see [Setting Up DocuSign Integration](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_docusign_integration_370804.htm&release=264.0.0&type=5 "Vlocity CLM uses DocuSign to support eSignatures. Using DocuSign, you can:").
    - **Access Code** is a password that the recipient must use to access the document. DocuSign provides this as an additional security feature.
4. In **Email Subject**, enter a subject line for the email message.
5. Enter the **Email Message** itself.
6. Select the notifications to send and when to send them.
    
    Envelope is a DocuSign signature session. The envelope expires if the signatories do not sign the document within the specified time frame.
7. Click **Send**.
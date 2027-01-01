---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9238d2f33ade63ca8786ee746e2769102f83eb9d5d0cd7b16c76eb6f7e2ddcbf
title: Submit a Contract for E-Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_submit_a_contract_for_esignature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_submit_a_contract_for_esignature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 596d91c35f39d1575ab72c449b6d1ec1965c9f48f6a463e3d5c1f17891707f6e
description: DocuSign manages the contract document signature flow. Use the Send for Signature button to initiate the e-signature process.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Submit a Contract for E-Signature

DocuSign manages the contract document signature flow. Use the Send for Signature button to initiate the e-signature process.

1. To initiate the contract for e-signature when the contract is in Negotiating state, click **Send for Signature** on the contract's record page.
    
    ![Send for Signature action button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_send_for_signature.png)
2. In the Choose Signers section, select the signers for the document.
    
    ![eSignature landing page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/f_contracts_signature_landing_page1_1.png)
3. To add the signers, click **Add Recipient** and then add enter the details on the Add Recipient page.
    
    ![Add recipient detail page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_add_recipient_page_1.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)
    
    Tip If you want certain recipients to receive the document at the same time, you can enter the same routing number for those recipients. For example, if you want Rose and Sean to receive the document at the same time, enter the same routing number for them.
4. In Email Subject, enter the subject line for the email message.
5. In Email Message, enter the message for the signers.
    
    You can add rich text for the email message.
6. In Attach Document, select the documents that you want to send for e-signature.
    
    The document list consists of the documents generated and supplementary documents. You can attach multiple documents from the same version and supplementary DOCX and PDF files. You can also upload attachments by using API.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note Contract attachments support only PDF and DOCX files.
7. Click **Configure Notifications** to configure the Reminders and Expiry notifications for the recipients.
    
    The configuration is dependent on the electronic signature envelope config or the contract type config. If vendor defaults are set, reminder and expiry notifications are disabled. The envelope is a DocuSign signature session. The envelope expires if the signatories don't sign the document within the specified time frame.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The number of days for envelope expiration notification must be greater than the number of days set to send the first reminder.
8. In the Choose Signers section, select the added signers for the document.
    
    The **Send** button is only active when at least one signer is selected.
9. Click **Send**.

**See Also**

[Add E-Signature Recipients](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_recipients.htm&release=264.0.0&type=5 "The recipients are associated with the contacts. You can add the signers also by using Add Recipient.")
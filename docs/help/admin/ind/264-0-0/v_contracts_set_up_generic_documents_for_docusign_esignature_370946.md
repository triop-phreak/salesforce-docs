---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a32bf79fae4ac518eef45ec94231d9c96cc6e7093f9cd45b050f57a4d856a117
title: Set Up Generic Documents For DocuSign eSignature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_generic_documents_for_docusign_esignature_370946.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_370946.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 095b34e5382911448b8f1a71f61a884df2db377bb4a6237497117c42d244a1f1
description: You can send documents generated from objects other than contract, such as quote, order, or opportunity, for eSignature through DocuSign.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Generic Documents For DocuSign eSignature

You can send documents generated from objects other than contract, such as quote, order, or opportunity, for eSignature through DocuSign.

You can use a sample Omniscript called **GenericDocuSign/sendEsignature** that you can add to record pages through Vlocity actions or add to another CLM Omniscript. You can send one or more documents at a time, and you can also send large-sized documents (large sized is considered to be over 7MB).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available in Fall '20 and later releases for ​Salesforce Industries Communications, Media, and Energy and HINS users.

To send documents generated from the Contracts object, you use a different process. For details, see [Submitting a Contract for eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_submitting_a_contract_for_esignature_377070.htm&release=264.0.0&type=5 "DocuSign manages the contract document signature flow. After DocuSign gathers the signatures, DocuSign sends the signed contract document back. Vlocity CLM can automatically attach the signed contract document to the latest version of the contract. Vlocity CLM and DocuSign are integrated to use eSignatures.").

If you want to send documents generated from a custom object, you must complete additional setup tasks. See [Set Up Generic Documents For DocuSign eSignature for Custom Objects](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_for_custom_objects_371350.htm&release=264.0.0&type=5 "You can send documents generated from custom objects for eSignature through DocuSign.").

See the following workflow for sending generic documents for eSignature through DocuSign:

1. Set up the DocuSign email account for generic documents.
2. Set up Vlocity actions to standard objects that you want to use (opportunity, order, quote).
3. Add Vlocity actions to the record pages to use generic DocuSign functionality.
4. Add the Generic DocuSign Envelope section to pages so you can see the status of the signatures.
5. Set up an Apex job to update the envelope status. For details, see [Scheduling a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleView?id=ind.v_contracts_scheduling_a_docusign_job_to_poll_for_document_signed_status.htm&release=264.0.0&type=5 "Vlocity Contract Lifecycle Management provides an Apex class called ContractEnvelopeStatusScheduler that you can schedule to poll DocuSign for statuses of envelopes submitted as part of the eSignature process. If you schedule this class from the Salesforce UI, it can only be scheduled every hour (this is intended Salesforce behavior). However, you can schedule the class from the Developer Console at more frequent intervals. Since DocuSign places its own 15-minute minimum interval requirement in between two successive calls, the following example shows how to schedule using schedulers that run 15 minutes apart, so that four jobs are run every hour. You can run this with less number of schedulers if you want to poll DocuSign less frequently.").
6. Generate documents that you want signed by using one of the CLM Omniscripts or upload documents into the Notes & Attachment section. For details about Omniscripts, see [CLM Omniscripts Overview](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clm_omniscripts_overview_386598.htm&release=264.0.0&type=5 "By using Vlocity Omniscripts, you can streamline your setup and workflow.").
7. Launch the **GenericDocuSign/sendEsignature** Omniscript, which sends your documents for eSignature.
8. After the Generic DocuSign Envelope Status displays as **Completed**, you can view the signed document in the **Notes & Attachments** section.
    
    ![The Envelope links and the ​Notes & Attachments​​ section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/genericdocusignnotesattachments.png)

- **[Set Up the DocuSign Email Account for Generic Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_docusign_email_account_for_generic_documents_370985.htm&release=264.0.0&type=5)**  
    For generic documents, you need to set up the DocuSign email account for the system admin user profile.
- **[Set Up Vlocity Actions to Standard Objects](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_vlocity_actions_to_standard_objects_371007.htm&release=264.0.0&type=5)**  
    For generic documents, set up Vlocity actions for DocuSign for standard objects (opportunity, order, quote).
- **[Add Vlocity Actions To Record Pages](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_vlocity_actions_to_record_pages_371029.htm&release=264.0.0&type=5)**  
    You can add the following Vlocity actions to record pages to help with your workflow.
- **[Add Generic DocuSign Envelopes To Record Pages](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_generic_docusign_envelopes_to_record_pages_371073.htm&release=264.0.0&type=5)**  
    To track the progress of your eSignatures, you can add the **Generic DocuSign Envelopes** section to record pages.
- **[Using the GenericDocuSign/sendEsignature Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_genericdocusign_sendesignature_omniscript.htm&release=264.0.0&type=5)**  
    The sendEsignature Omniscript sends one or more generic documents (not generated from contracts) to DocuSign for eSignatures. You can send documents generated from other objects, such as quote, order, or opportunity, or send documents from custom objects.
- **[DocuSign Configuration Settings for Generic Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_docusign_configuration_settings_for_generic_documents.htm&release=264.0.0&type=5)**  
    Use this table to change any settings related to sending your generic documents for eSignature through DocuSign.
- **[Set Up Generic Documents For DocuSign eSignature for Custom Objects](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_for_custom_objects_371350.htm&release=264.0.0&type=5)**  
    You can send documents generated from custom objects for eSignature through DocuSign.
- **[clmOsGenericDocuSignSendEnvelope Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmosgenericdocusignsendenvelope_lightning_web_component.htm&release=264.0.0&type=5)**  
    This Lightning Web Component is an OmniscriptBaseMixin component that sends documents for eSignature through DocuSign using the DocuSign API.
- **[clmOSGenericSelectableItems Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmosgenericselectableitems_lightning_web_component.htm&release=264.0.0&type=5)**  
    This Lightning Web Component is an **OmniscriptBaseMixin** that returns a list of generic objects. In this case, the LWC lists documents for sending eSignatures to DocuSign. These documents are attached to an object.
- **[clmOsSelectRecipients Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmosselectrecipients_lightning_web_component.htm&release=264.0.0&type=5)**  
    This Lightning Web Component is an **OmniscriptBaseMixin** that returns a list of contacts, and adds the routing number, recipient role, and recipient type for sending eSignatures to DocuSign.
- **[Generic DocuSign API](https://help.salesforce.com/s/articleView?id=ind.v_contracts_generic_docusign_api_372005.htm&release=264.0.0&type=5)**  
    You can use the Generic DocuSign API to send one or more generated documents for eSignature. Your generated documents can be associated with either standard or custom objects.
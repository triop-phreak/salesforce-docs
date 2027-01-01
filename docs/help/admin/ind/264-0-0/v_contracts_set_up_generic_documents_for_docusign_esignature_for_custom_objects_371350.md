---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0ccd65fb540be2ef5c8c7a8605308ea4a78e37149c9efb1c3849d5a2e4f5212
title: Set Up Generic Documents For DocuSign eSignature for Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_generic_documents_for_docusign_esignature_for_custom_objects_371350.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_for_custom_objects_371350.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb9f4f1f6e19d4d8dc9c9ad6935f60dab09e0bd380768b70dcb453d380880fb9
description: You can send documents generated from custom objects for eSignature through DocuSign.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Generic Documents For DocuSign eSignature for Custom Objects

You can send documents generated from custom objects for eSignature through DocuSign.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available in Fall '20 and later releases for ​Salesforce Industries Communications, Media, and Energy and HINS users.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

CLM supports sending large documents for eSignature with a file size of 7MB or less.

You must complete the following additional setup tasks.

1. Complete the setup tasks in [Set Up Generic Documents For DocuSign eSignature](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_generic_documents_for_docusign_esignature_370946.htm&release=264.0.0&type=5 "You can send documents generated from objects other than contract, such as quote, order, or opportunity, for eSignature through DocuSign.").
2. Add a lookup field for the custom object to the **Generic DocuSign Envelope** object.
3. Add a custom setting to the **DocuSign Envelope Object Setting**.
4. Set up a generic recipient translator.
5. Set up a document selector.
6. Set up a recipient selector.

- **[Add a Lookup Field for the Generic DocuSign Envelope Object](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_a_lookup_field_for_the_generic_docusign_envelope_object_371376.htm&release=264.0.0&type=5)**  
    Complete this procedure to add a lookup field for your custom object to reference the **Generic DocuSign Envelope** object.
- **[Add a Custom Setting to the DocuSign Envelope Object Setting](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_a_custom_setting_to_the_docusign_envelope_object_setting_371425.htm&release=264.0.0&type=5)**  
    Complete this procedure to add setting for your custom object to reference the **Generic DocuSign Envelope** object.
- **[Set Up a Generic Recipient Translator](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_generic_recipient_translator_371453.htm&release=264.0.0&type=5)**  
    Complete this procedure to translate a recipient’s email notification to a specific language using a provided locale code.
- **[Set Up a Document Selector](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_document_selector_371474.htm&release=264.0.0&type=5)**  
    Complete this procedure to return a list of documents to be attached to an envelope to be sent to DocuSign for eSignature for a custom object.
- **[Set Up a Recipient Selector](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_recipient_selector_371493.htm&release=264.0.0&type=5)**  
    Complete this procedure to create a list of recipients that will receive the DocuSign envelope for signing or viewing for a custom Generic DocuSign APIGeneric DocuSign APIobject.
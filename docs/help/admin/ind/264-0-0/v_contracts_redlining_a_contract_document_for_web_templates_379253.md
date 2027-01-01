---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0808e880cbe03257608bf23066b35c5f700afae8d8f521f88c9077eb367c386c
title: Redlining a Contract Document for Web Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_redlining_a_contract_document_for_web_templates_379253.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_redlining_a_contract_document_for_web_templates_379253.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 905d545479f40409c48859b2f1edac71d507f1594e81709b9d65304c50cbd079
description: Vlocity CLM tracks changes using redlines for internal use at your company. This helps you track changes that have been made to a contract while you are internally customizing the contract. Vlocity CLM tracks every change that anyone at your company makes to any contract.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Redlining a Contract Document for Web Templates

Vlocity CLM tracks changes using redlines for internal use at your company. This helps you track changes that have been made to a contract while you are internally customizing the contract. Vlocity CLM tracks every change that anyone at your company makes to any contract.

Changed text appears in red. Deleted text appears with a line through it. Track changes includes information about who made the change, as well as the change date and time. You can review the changes and accept or reject them, using the rich text editor buttons.

Attention

CLM supports this feature only internally at your company. It isn't supported for you to use externally with your customers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is for Web templates only. If you want to track changes for Microsoft Word DOCX templates, you need to use the Track Changes feature in Microsoft Word, which CLM uses to reconcile documents. For details, see [Reconcile Documents for Microsoft Word DOCX Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_reconcile_documents_for_microsoft_word_docx_templates_380737.htm&release=264.0.0&type=5 "To track changes in documents for Microsoft Word DOCX templates, you must configure custom settings, contract type settings, and set up context sections or clause sections.").

To enable internal redlining for contracts, the Contract Management Configuration TrackContractRedlines setting must have the **Setup Value Yes**. For more information, see [Enable or Disable Contract Redlining at the Org Level](https://help.salesforce.com/s/articleView?id=ind.v_contracts_enabling_or_disabling_contract_redlining_at_the_org_level_369167.htm&release=264.0.0&type=5 "To enable contract redlining, the Contract Management Configuration custom setting, TrackContractRedlines must have the Setup Value Yes. If this custom setting is No, contract redlining is disabled for the entire org.") or [Enable or Disable Contract Redlining at the Document Template Level](https://help.salesforce.com/s/articleView?id=ind.v_contracts_enabling_or_disabling_contract_redlining_at_the_document_template_level_369129.htm&release=264.0.0&type=5 "You can enable or disable internal redlining for each document template. In the Document Template Designer, select Track Redlines.").

To redline a contract document:

1. On the Contract record detail page, expand the **Contract Documents** Visualforce page.
    
    ![Create New Version screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_version_of_a.jpg)
2. Click **Check Out to Customize**.
    
    You receive a message indicating that Vlocity CLM will create a new version of the contract document.
3. Click **Continue**.
    
    The contract document preview opens.
4. Click any part of the document to open the rich text editor and edit the document.
5. Click **Save All Sections**.
6. When you are finished editing the document, click **Check In**.
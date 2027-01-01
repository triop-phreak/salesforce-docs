---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bc1dc1c261c3b440f239733df9644f323d83f28ac9ac8a53cd0b0c36e80490c
title: Previewing a Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_previewing_a_contract_377021.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_previewing_a_contract_377021.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e8c1c77477f0e82711a7a127a93c2657a10a8b0e63a376c23c2f5d60a02520c
description: You can preview a contract in HTML format. You can also generate a PDF or Microsoft Word document from the HTML document and attach that document to the Contract object. You can do this for both active and inactive versions of the contract document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Previewing a Contract

You can preview a contract in HTML format. You can also generate a PDF or Microsoft Word document from the HTML document and attach that document to the Contract object. You can do this for both active and inactive versions of the contract document.

For example, version four is the active contract document version. You can also view versions one, two, and three and create Microsoft Word or PDF files from those versions. This is useful if someone deleted Vlocity CLM-generated Microsoft Word or PDF file for an older, inactive version, and you need to examine that version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The version you see could have just been generated from a template, customized, or imported as part of Microsoft Word reconciliation (Microsoft Word reconciliation is supported only for contracts generated from Web document templates). Clicking **View** shows you the latest data.

You can download a Microsoft Word or PDF file. You can attach a Microsoft Word or PDF file. The contract document view is read-write.

1. On the Contract record detail page, expand the **Contract Documents** Visualforce page.
2. Expand the contract document version to preview.
    
    ![Create New Version screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_new_version_of_a.jpg)
3. Click **View**.
    
    ![Preview a contract screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/preview_a_contract.jpg)
4. From the preview, you can attach a Microsoft Word or PDF document to the contract document.
    
    - To attach a PDF file, click **Attach PDF**.
        
        Vlocity CLM uses the Salesforce.com PDF rendering service to create PDF documents. This service has its limitations. For more information, see "[Visualforce PDF Rendering Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_output_pdf_considerations.htm)," in the **Visualforce Developer Guide**.
    - To attach a Microsoft Word file, click **Attach Word**.
5. From the preview, you can download the contract document as a Microsoft Word or PDF file.
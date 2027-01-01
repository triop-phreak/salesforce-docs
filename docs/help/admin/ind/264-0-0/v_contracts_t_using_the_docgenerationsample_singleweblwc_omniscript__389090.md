---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7615ca583703ef35075d4c08dc95658e1ff70be759cf973c5efdc4673eb1be02
title: Using the docGenerationSample/singleWebLwc Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_using_the_docgenerationsample_singleweblwc_omniscript__389090.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singleweblwc_omniscript__389090.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 583b5dc849e028eb5076b8d89e1608d7b8d0ae9624320dc4e4e5749482b8fd0b
description: This Omniscript generates documents from Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the docGenerationSample/singleWebLwc Omniscript

This Omniscript generates documents from Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.

## singleWebLwc Omniscript Steps

1. Enter Object ID
    
    You must enter the Object ID.
    
    **ObjectId**
    
    ![You have to enter the Object ID of the Salesforce Object in this window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_singledocweblwc_omniscript_step1.png)
2. Pick A Template
    
    Select a template, or search for a template and then select it.
    
    The list only displays all available Vlocity Web Templates type.
    
    ![From the Pick a template window you have to search and select the template that you want to use for document generation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_singledocweblwc_omniscript_step2.png)
3. Generate Document
    
    Optional: Select the file formats and other options. Each option is set to its default unless you change it. See the Omniscript step properties table for further details.
    
    ![From the generation options window select the file formats and other generation options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_singledocweblwc_omniscript_step3.png)
    
    Then you can download or email the file. Define the email recipients before you can email the file. For details, see the GenerateDocument step in Omniscript Structure.
    
    ![From the generate document window you can download or email the generated document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_singledocweblwc_omniscript_step4.png)

## singleWebLwc Omniscript Structure

Review these properties in this Omniscript. If you want to customize the Omniscript, cloning and renaming a copy is recommended.

- Script Configuration
    
    These fields are preset:
    
    - **Type** docGenerationSample
    - **SubType** singleWebLwc
- EnterObject
    
    **ObjectId** This is the Salesforce Object ID that is assigned to contextID later in the **Set Values** step.
- GetDocumentTemplates
    
    This Data Mapper extract step retrieves all active Web templates using the **DocGenSample-GetDocumentTemplatesForType** Data Mapper Interface.
- PickTemplate
    
    This step captures the different IDs of the templates in the DocumentTemplate selectable list using the LWC component **clmSelectableItems**.
- GenerationOptions
    
    **DownloadFileFormat** What type of document do you want to download?
    
    - **all** (default) You can download all file formats.
    - **docx** You can download Microsoft Word files.
    - **pdf** You can download PDF files.
    - **None** You can’t download any files.
    
    **AttachFileFormat** What file type do you want to attach?
    
    - **docx** (default) You can attach Microsoft Word files.
    - **pdf** You can attach PDF files.
    - **docx, pdf** You can attach Microsoft Word files and PDF files.
    - **None** You can’t attach any file.
    
    **Document Viewer** What do you want to use to preview your document?
    
    - **VlocityClientSideViewer** (default) You can use the Vlocity Client-Side Viewer to preview the document.
    - **None** You can’t preview the document.
    
    **UseTemplateDRExtract** What do you want to use to generate your document?
    
    - **Yes** (default) Token values are extracted from the Data Mapper associated with the template you’re using.
    - **No** Token values must be available in Omniscript data and mapped in the template's Data Mapper. Ensure that all the token mapping of that Data Mapper in the template is mapped with the Omniscript data. The SetValues Omniscript property stores the data.
    
    **DocumentTitle** This gives the option to overwrite the file name for display purposes in the document preview.
- Set Values
    
    This step sets the required variables for document generation.
    
    Mandatory LWC inputs:
    
    - **contextId** Salesforce Object ID of the object on which the document is generated. The ObjectID is used in the **SetValues** step to set the contextID.
    - **templateID** Web template ID
    - **documentTitle** File name of the generated document
    
    Optional LWC Inputs:
    
    - **attachFileFormat** Attachment formats supported are DOCX, PDF, or both
    - **documentViewer** Displays the document in the viewer
    - **downloadFileFormat** Download formats supported are DOCX, PDF, or both
    - **useTemplateDRExtract** Determines whether you want to use the Extract Data Mapper specified in the document template you’re generating the document with or provide data extracted within the Omniscript to the template. The SetValues Omniscript property stores the data.
- Generate Document
    
    This step generates the document with the option of sending an email with the generated document attached as a Microsoft Word file or PDF file. Generation uses the LWC component **clmOsWebGenerateDocument** that uses Javascript to invoke Apex classes for document generation. The mandatory input fields are context Id, template Id, and document-title.
    
    If you're going to send emails with the generated document as an attachment, you can set up the email recipients and the email message here.
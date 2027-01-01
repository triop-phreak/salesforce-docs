---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f07941d0e33cc2734b1e847e942d53f93476239247da21df3171e11b101ee37
title: Using the docGenerationSample/singleDocxVF Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_using_the_docgenerationsample_singledocxvf_omniscript_387431.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxvf_omniscript_387431.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47b2abbf7a408fc646af88fe3634c90ea90fb84da768cc692f21656d5b99c80f
description: This Omniscript generates documents from your Microsoft Word DOCX templates or your Microsoft PowerPoint PPTX templates. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the docGenerationSample/singleDocxVF Omniscript

This Omniscript generates documents from your Microsoft Word DOCX templates or your Microsoft PowerPoint PPTX templates. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document.

Attention

In Spring '25, Salesforce has retired Visualforce-based document generation Omniscripts included in the Install DocGenerationSample datapack from the Industries Communications, Media, Energy & Utilities (CME), and Insurance (INS) managed packages. Salesforce won't support or upgrade the sample or cloned versions of the retired VF Omniscripts. You must transition to the Lightning Web Components-based Omniscripts, which are already available in the Install DocGenerationSampleLwc datapack of these managed packages. See ​[Visualforce-Based Document Generation Omniscripts Are Being Retired](https://help.salesforce.com/s/articleView?id=release-notes.rn_v_contracts_visualforce_based_document_generation_omniscripts_are_retired.htm&release=254&type=5&language=en_US) ​.

## Omniscript Steps

1. Enter Object ID
    
    You are required to make a selection for both fields.
    
    **ObjectId** Salesforce Object ID
    
    **Template Type** Microsoft Word DOCX or Microsoft PowerPoint PPTX
    
    ![Illustrates the Edit Object Id Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssingledocxvfstep1.png)
2. Pick A Template
    
    Select a template, or search for a template and then select it.
    
    ![Illustrates the Pick a template Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssingledocxvfstep2.png)
3. Generation Options
    
    You can use the default values, or you can select different values for downloading, attaching, document generation, and PDF generation. You can select the option of **\--clear--** if you want the fields to be blank.
    
    If the fields are blank, the Omniscript uses the settings in the document template and if they aren't set there, the Omniscript uses the organization-level settings.
    
    ![Illustrates the EGeneration Options Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssingledocxvfstep3.png)
4. Generate Document
    
    The Omniscript generates the document, and you can download and email the document according to your generation options.
    
    ![Illustrates the Generate Document Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssingledocxvfstep4.png)

## Omniscript Structure

Review these properties in this Omniscript. If you want to make changes to the structure, Vlocity recommends that you clone a copy of this Omniscript and rename it.

- Script Configuration
    
    These fields are preset:
    
    **Type** docGenerationSample
    
    **SubType** singleDocxVF
- EnterDetails
    
    **ObjectId** This is the Salesforce Object ID that will be assigned to contextID later in the **Set Values** step.
    
    **Template Type** You can use either a Microsoft Word (DOCX) template or Microsoft PowerPoint (PPTX) template.
- GetDocumentTemplates
    
    This Data Mapper extract step retrieves all active all active DOCX or PPTX Templates(JSON Based) using the **DocGenSample-GetDocumentTemplatesForType** Data Mapper Interface.
- PickTemplate
    
    This step captures the different IDs of the templates using the DocumentTemplate selectable list.
- Set Values
    
    This step sets the required variables for document generation.
    
    **contextId** Salesforce Object ID
    
    **templates** Selected template IDs
    
    **templateType** Microsoft Word (DOCX) template or Microsoft PowerPoint (PPTX) template
- GenerationOptions
    
    This sets the values for generation options for the following fields:
    
    **DownloadFileFormat** What type of document do you want to download?
    
    - **all** (default) You can download all file formats.
    - **docx** You can download Microsoft Word files.
    - **pptx** You can download Microsoft PowerPoint files.
    - **pdf** You can download PDF files.
    - **none** You cannot download any files.
    
    **AttachFileFormat** What file type do you want to attach?
    
    - **docx** (default) You can attach Microsoft Word files.
    - **pptx** You can attach Microsoft PowerPoint files.
    - **pdf** You can attach PDF files.
    - **docx, pdf** You can download Microsoft Word and PDF files.
    - **pptx, pdf** You can attach Microsoft PowerPoint files and PDF files.
    - **none** You cannot attach any files.
    
    **Document Viewer** What do you want to use to preview your document?
    
    - **VlocityClientSideViewer** (default) You use the Vlocity Client Side Viewer to preview the document.
    - **None** You cannot preview the document.
    
    **DocGenerationMechanism** What do you want to use to generate your document?
    
    - **VlocityClientSide** (default) You use Vlocity Client side to generate the document.
    - **VlocityCloud** This feature is for beta users only.
    
    **PdfGenerationSource**
    
    - **VlocityClientSide** (default) The PDF is generated by Vlocity Client Side.
    - **Salesforce** The PDF is generated by Salesforce.
    - **Vlocity Cloud** This feature is for beta users only.
    
    **UseTemplateDRExtract** Do you want to use the Data Mapper in the template or do you want to provide data extracted within the Omniscript?
    
    - **Yes** (default) Token values are extracted from the Data Mapper associated with the template you're using.
    - **No** Token values need to be available in Omniscript data and mapped in the template's Data Mapper. You must make sure that all the token mapping of that Data Mapper in the template is mapped with the Omniscript data.
    
    **DisplayTitle** This gives the option to overwrite the file name for display purposes in the document preview.
- Set Generation Options
    
    In this step, the values from the previous step are mapped to the corresponding variables.
- Generate Document
    
    This step generates the document with the option of sending an email with the generated document attached.
    
    The HTML template **docgensample-object-document-creation-docx-template** uses JavaSript to invoke Apex classes for document generation.
    
    The components **ValidateVariables** and **ValidateMessage** are used for validation to make sure that the required variables (templateId, contextID, templateType) are correctly set before document generation.
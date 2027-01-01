---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8513bb60cb753561c9e0d55a36c405938638ffba9bd012d3c780e6495c387de
title: Using the docGenerationSample/singleDocxLwcGuestUser Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_using_the_docgenerationsample_singledocxlwcguestuser_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_docgenerationsample_singledocxlwcguestuser_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85a86204bc293dce30906fe9b42165513a9241eed9113359351b363535d2ae9d
description: For guest users, this sample Omniscript generates one document from your Microsoft Word .docx document templates or your Microsoft PowerPoint .pptx document templates.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the docGenerationSample/singleDocxLwcGuestUser Omniscript

For guest users, this sample Omniscript generates one document from your Microsoft Word .docx document templates or your Microsoft PowerPoint .pptx document templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note When retrieving the Context ID using Data Mappers or an Integration Procedure, make sure to store the ContextId using a SetValue action in the Omniscript. This ensures the value persists and remains accessible for guest users during document generation.

For guest users, the Omniscript expects an encrypted ID to be passed to the Lightning Web Component (LWC). A guest user picks a template, selects different options for generating, and CLM generates the document.

You can use this Omniscript, which is a Salesforce Lightning Web Component, as a starting point for your own custom Omniscript. If you want to customize it, clone the existing version and make your changes to that Omniscript.

You can add this Omniscript to the pages of different objects, not just contracts. You can use this Omniscript for other objects like quotes, orders, or opportunities. For example, you can add it to the Quotes page to easily access it from there.

Or, you can add this LWC to your own Omniscripts, and create a step to include it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)

Tip

If you don’t see the **docGenerationSample/singleDocxLwcGuestUser** Omniscript available in **Vlocity Omniscript Designer**, go to **Vlocity Templates** to import and activate it. Click the upper-right dropdown arrow and select **Install DocGenerationSampleLwc**. Select the Omniscript **Single Doc - DOCX (LWC - Guest User)** and the Omnistudio Data Mapper **GuestUser-DocGenSample-ExtractDocumentTemplatesLWC** to import.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Unlike other CLM Omniscripts, you must activate the **docGenerationSampleLwc/singleDocxLwcGuestUserLwc** Omniscript before you can preview it. You preview this Omniscript in the LWC Preview tab.

## Lightning Web Components used in this Omniscript

For details on each LWC, click the name in the following list:

- [clmOsDocxGenerateDocument](https://help.salesforce.com/s/articleview?id=ind.v_contracts_t_clmosdocxgeneratedocument_lightning_web_component_384166.htm)
- [clmSelectableItems](https://help.salesforce.com/s/articleview?id=ind.v_contracts_t_clmselectableitems_lightning_web_component_385048.htm)

## Omniscript Steps

1. Enter Object ID and Template Type
    
    For guest users, the Omniscript expects an encrypted ID to be passed to the LWC.
    
    You can only choose a Microsoft Word DOCX or Microsoft PowerPoint PPTX document template.
    
    ![Illustrates the Edit Object Id UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/singledocxlwcguestuser_1.png)
2. Pick a Template
    
    Select the name of your document template.
    
    ![Illustrates the Pick a Template UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/singledocxlwcguestuser_2.png)
3. Generation Options
    
    Select different download, attach, generation, and Data Mapper options. For setting up these options and the details, see Generation Options in the Omniscript Structure. Or if you clear all these fields, the Omniscript uses the org-level settings.
    
    **Download File Format** PDF is the default for this sample Omniscript and this field is read-only.
    
    **Attach File Format** PDF is the default for this sample Omniscript and this field is read-only.
    
    **Document Viewer** Setting that displays a preview of the generated document or a thumbnail (a PDF icon)
    
    **Doc Generation Mechanism** Source of the document generation
    
    **Pdf Generation Source** Source of the PDF generation
    
    **Use Template DRExtract?** Whether you want to use values extracted from the associated template or do you want to provide data.
    
    ![Illustrates the Generation Options UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/singledocxlwcguestuser_3.png)
4. View Your Generated Document
    
    ![Illustrates the Generate Document UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/singledocxlwcguestuser_4.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    The email option isn’t available for guest users.

## Omniscript Structure

- Script Configuration
    
    When you select the Enable LWC check box, you can see the code necessary to embed this LWC in your own code:
    
    `The component tag is <c-doc-generation-sample-single-docx-lwc-guest-user-english></c-doc-generation-sample-single-docx-lwc-guest-user-english>`
- EnterObject
    
    **ObjectID**: It captures the Salesforce ID of the object on which the document is generated. This ObjectId is used in the **SetValues** step to set the contextID.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    Vlocity requires the ObjectId parameter for document generation, and you must assign a value. For guest users, the Omniscript expects an encrypted ID to be passed to the LWC. The encrypted ID must be passed from Vlocity APIs, such as CPQ APIs.
    
    **TemplateType**: This Omniscript supports only DOCX or PPTX template types, so you can’t change these values.
- GetDocumentTemplates
    
    The **DocGenSample-ExtractDocumentTemplatesLWC** Data Mapper extracts all the templates with the Microsoft Word DOCX or Microsoft PPTX document template type. Click the link next to the Data Mapper field if you want to edit the Data Mapper filters based on your requirements.
- PickTemplate
    
    This component displays the list of templates and is created from the **clmSelectableItems** LWC. You’re required to define the following parameters for this LWC:
    
    - **template-list**: Displays the list of templates from the extract results of the Data Mapper.
    - **clear-state-on-change**: Clears the previously selected template if the user goes back in the Omniscript because they want to change their previous selection.
- SetValues
    
    You’re required to define the following parameters for this LWC because they’re necessary for document generation.
    
    **contextId** Salesforce Object ID for which the document is needed. For guest users, the Omniscript expects an encrypted ID to be passed to the LWC. The encrypted ID must be passed from Vlocity APIs, such as CPQ APIs.
    
    **selectedTemplate** Select the document template data from the previous step.
    
    **templateType** The only options are Microsoft Word DOCX or Microsoft PowerPoint PPTX document templates. The LWC uses templateType from the Omniscript DataJSON, and if it doesn’t exist, the LWC gets it from the Template Query.
- GenerationOptions
    
    **attachFileFormat** What are the file formats you want to attach?
    
    - pdf is the default for this sample Omniscript, and this field is read-only.
    
    **documentViewer** How do you want to view the generated document?
    
    - VlocityClientSideViewer (displays preview of document)
    - None (displays thumbnail, which is a Microsoft Word icon)
    
    **docGenerationMechanism** What does the LWC use to generate the document? VlocityClientSide is the only option because Vlocity Cloud is for beta users only.
    
    **pdfGenerationSource** Where does the LWC use to generate the PDF? VlocityClientSide is the only option.
    
    **downloadFileFormat** What are the file formats you want to download?
    
    - pdf is the default for this sample Omniscript, and this field is read-only.
    
    **useTemplateDRExtract** Do you want to use the Data Mapper in the template or do you want to provide data extracted within the Omniscript?
    
    - **Yes** Token values are extracted from the Data Mapper associated with the template you're using.
    - **No** Token values must be available in Omniscript data and mapped in the template's Data Mapper. You must ensure that all the token mapping of that Data Mapper in the template is mapped with the Omniscript data.
- Set Generation Options
    
    The Omniscript sets the options that you defined in the **GenerationOptions** step.
- Generate Document
    
    The **clmOsDocxGenerateDocument** LWC generates PDF documents that you can download. Documents using DOCX templates are stored in Content Version. The list of PDF documents are available in the Notes & Attachments section on the Related tab of the page. The Type is **File** for documents because they’re stored in Content Version.
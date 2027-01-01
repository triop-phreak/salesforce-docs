---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5decdaa1e5fe88918ca7caddedd5bad7340d9adde2f165c6b1a45d9a27673f16
title: Using the docGenerationSample/singleWebVF Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_using_the_docgenerationsample_singlewebvf_omniscript_387811.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singlewebvf_omniscript_387811.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e3606f81618b7920b1965f1b3175024e6a6e7cfd2e3ad9eeb0894942507a29a
description: This Omniscript generates documents from your Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the docGenerationSample/singleWebVF Omniscript

This Omniscript generates documents from your Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.

Attention

In Spring '25, Salesforce has retired Visualforce-based document generation Omniscripts included in the Install DocGenerationSample datapack from the Industries Communications, Media, Energy & Utilities (CME), and Insurance (INS) managed packages. Salesforce won't support or upgrade the sample or cloned versions of the retired VF Omniscripts. You must transition to the Lightning Web Components-based Omniscripts, which are already available in the Install DocGenerationSampleLwc datapack of these managed packages. See ​[Visualforce-Based Document Generation Omniscripts Are Being Retired](https://help.salesforce.com/s/articleView?id=release-notes.rn_v_contracts_visualforce_based_document_generation_omniscripts_are_retired.htm&release=254&type=5&language=en_US) ​.

## Omniscript Steps

1. Enter Object ID
    
    You must enter the Object ID.
    
    **ObjectId**
    
    ![Illustrates the Enter Object Id Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssinglewebvfstep1.png)
2. Pick A Template
    
    Select a template, or search for a template and then select it.
    
    ![Illustrates the Pick a template Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssinglewebvfstep2.png)
3. Generate Document
    
    The Omniscript generates the document, and you can click the plus sign to generate a Microsoft Word file or PDF file.
    
    ![Illustrates the Generate Document Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssinglewebvfstep3good.png)
    
    Then you can download or email the file. You must define the email recipients before you can email the file. For details, see the GenerateDocument step in Omniscript Structure.
    
    ![Illustrates a successfully generated document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/omniscriptssinglewebvfstep3a.png)

## Omniscript Structure

Review these properties in this Omniscript. If you want to make changes to the structure, Vlocity recommends that you clone a copy of this Omniscript and rename it.

- Script Configuration
    
    These fields are preset:
    
    **Type** docGenerationSample
    
    **SubType** singleWebVF
    
    The **Seed Data Json** sets the **TemplateType** variable to **Vlocity Web Template**.
- EnterObject
    
    **ObjectId** This is the Salesforce Object ID that will be assigned to contextID later in the **Set Values** step.
- GetDocumentTemplates
    
    This Data Mapper extract step retrieves all active Web templates using the **DocGenSample-GetDocumentTemplatesForType** Data Mapper Interface.
    
    From the **Script Configuration** step, the **Seed Data Json** sets the **TemplateType** variable to **Vlocity Web Template**.
- PickTemplate
    
    This step captures the different IDs of the templates using the DocumentTemplate selectable list.
- SetValues
    
    This step sets the required variables for document generation.
    
    **templateID** Web template ID
    
    **contextId** Salesforce Object ID
- CreateObjDocument
    
    This step is required and invokes the Apex class **ObjectDocumentService** to create different sections of the document based on the Web template.
    
    This step includes the following remote options:
    
    **contextId** Salesforce object ID
    
    **templateId** Web template ID
    
    **useTemplateDRExtract** Do you want to use the Data Mapper in the template or do you want to provide data extracted within the Omniscript?
    
    - **Yes** (default) Token values are extracted from the Data Mapper associated with the template you're using.
    - **No** Token values need to be available in Omniscript data and mapped in the template's Data Mapper mapper. You must make sure that all the token mapping of that Data Mapper in the template is mapped with the Omniscript data.
- Generate Document
    
    This step generates the document with the option of sending an email with the generated document attached as a Microsoft Word file or PDF file.
    
    If you're going to send emails with the generated document as an attachment, you can set up the email recipients and the email message here.
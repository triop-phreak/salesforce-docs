---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fa5f002aaa83cf277c10ce087bedc8ac1e2c59495bc50c2a8cf00b59ffb23a8
title: Using the fndmultiDocxLwc Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_fndmultidocxlwc_omniscript_steps_394713.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_fndmultidocxlwc_omniscript_steps_394713.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 573c49a1790001851813b04ddd6f1a01abcb3591043af76da63ea1434b94c58d
description: You can use fndmultiDocxLwc Omniscript to generate documents from more than one document template at a time. The fndmultiDocxLwc Omniscript supports both Microsoft Word and Microsoft PowerPoint templates.
products:
  - Omnistudio Document Generation
release: "264"
---
# Using the fndmultiDocxLwc Omniscript

You can use fndmultiDocxLwc Omniscript to generate documents from more than one document template at a time. The fndmultiDocxLwc Omniscript supports both Microsoft Word and Microsoft PowerPoint templates.

Here's an example workflow of a sales rep using this Omniscript from a custom button:

1. Enter Object ID.
    
    Make a selection for these fields:
    
    **ObjectId**: ID of the Salesforce Object from which the system retrieves data for the document.
    
    **Template Type**: Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document template
    
    ![On this window you need to enter the ObjectID and template type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_multidocxlwcomniscript_step1.png)
2. Pick template(s).
    
    You can select more than one document template, but ensure that you select at least one template. Also, you can search for document templates in the Search field.
    
    ![On the pick a template window select the templates that you want to use for document generation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_multidocxlwcomniscript_step2.png)
3. Arrange templates.
    
    To change the order of the templates, drag them. Also, select the templates that use their Omnistudio Data Mapper data. If you select the UseDRData checkbox, data comes from the template's Data Mapper. If you deselect the UseDRData checkbox, you provide data extracted within the Omniscript to the template. The SetValues Omniscript property stores the data within the Element Name and Value fields.
    
    You can define the element values based on the tokens of the document template. For example, if the token is contractterm, then click Add New Element Value, enter the value of the Element Name as contractterm, and then enter the contract term value (months) in the Value field. Save your changes.
    
    ![You can drag lines to rearrange the order of the document templates, this changes the order in which the documents are generated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_multidocxlwcomniscript_step4.png)
4. Generation Options
    
    Optional: Select the required options to download, attach, generate documents, and generate the .pdf file. The system shows the respective default values in the fields. If you don't want to use those values, select the **\--clear--** option.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note Create different document titles for the .docx or .pptx documents that you want to generate by using commas to separate the document titles. Document Title is a mandatory field in Document Generation.
    
    ![On the Generations Options window, you can select the options to download, attach, generate documents, and generate the .pdf file.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm236_fndmultidocxlwcomniscript_generationoptions.png)
5. Generate Document
    
    After you generate the documents, click **Merge PDF Documents** to merge them into a single PDF. The Merge PDF Documents option is only available when you select multiple templates in the previous step.
    
    ![Using the Merge PDF Documents button you can merge your multiple documents into one PDF document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_multidocxlwcomniscript_step6.png)
6. Generate Merge Document
    
    Download the merged .pdf file after the Omniscript generates it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    The size limit for final document after merging all generated documents is 10 MB.
    
    ![Output of the generated document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm234_multidocxlwcomniscript_step7.png)
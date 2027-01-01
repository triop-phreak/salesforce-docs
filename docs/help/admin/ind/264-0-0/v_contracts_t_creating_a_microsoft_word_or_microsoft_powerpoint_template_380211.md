---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fbf2482771ad0751a6ce5fcf2911201ebdf0878283218028ef1bb614e77c5f7
title: Creating a Microsoft Word or Microsoft PowerPoint Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e182a432398c546c788c87fcbc47eda46d71841768a85b5c8ffd99e277f430c9
description: Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Microsoft Word or Microsoft PowerPoint Template

Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document.

The ability to use Microsoft Word and Microsoft PowerPoint files as the basis of Vlocity Document Templates has been introduced in ​Salesforce Industries Communications, Media, and Energy Winter '18, Minor release, Version 101.2.900.151.

To import the data, you can use a Omnistudio Data Mapper or create a custom class using multiple Data Mappers or queries to retrieve large amounts of data (for example, over 1,000 records).

After you complete the document, you create a document template and drag the file into the document template designer. The Document Template object is a container to hold the .docx or .pptx file.

If you include a table of contents in your Microsoft Word document, after Vlocity CLM generates the contract, you can refresh the table of contents in the Microsoft Word file.

To create a Microsoft Word or Microsoft PowerPoint document template:

1. Create a document in Microsoft Word or Microsoft PowerPoint.
    
    To include tokens, see [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&release=264.0.0&type=5 "You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.").
    
    To include clause sections or context sections for document reconciliation, see [Reconcile Documents for Microsoft Word DOCX Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_reconcile_documents_for_microsoft_word_docx_templates_380737.htm&release=264.0.0&type=5 "To track changes in documents for Microsoft Word DOCX templates, you must configure custom settings, contract type settings, and set up context sections or clause sections.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    We recommend creating templates using Microsoft Word or Microsoft PowerPoint in a Windows environment.
2. Using the App Launcher, go to **Vlocity Document Template**.
3. Click **New**.
4. Enter the **Name**.
5. From the **Template Type** list, select **Microsoft Word .DOCX Template** or **Microsoft PowerPoint .PPTX Template**.
6. From the **Language** list, select your preferred language.
    
    Default language is set to English.
7. From the **Token Mapping** list, select **JSON Based**.
    
    ![Start New Template Screen. First item is the Name that is a required field and text entry. Next field is Template Type and is a required field with a drop down selection. Third field is Language with a drop down selection. Last field is Token mapping and is a required field with drop down selection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_ms_word_template.png)
8. From the **Token Mapping Method**, select one of the following:
    
    - **Data Mapper**: Enter a Mapping Data Mapper Bundle Name.
    - **Custom Class**: Enter a Custom Class Name. Skip to Step 10. For details about defining a custom class, see [Rules For Using a Custom Class in a Microsoft Word or Microsoft PowerPoint Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_rules_for_using_a_custom_class_in_a_microsoft_word_or_microsoft_powerpointtemplate_380901.htm&release=264.0.0&type=5 "You must use a particular structure and content when you create a custom Apex class to use in a Microsoft Word or Microsoft PowerPoint document template.").
9. Enter a **Mapping Data Mapper Bundle Name** to transform data to be used in tokens. For details about creating Data Mappers, see [Omnistudio Data Mappers](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5).
10. Enter a **Data Extract Data Mapper Bundle Name** to retrieve Salesforce data to be used in tokens. For details about creating Data Mappers, see [Omnistudio Data Mappers](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_dataraptors_45587.htm&type=5)
11. Optional: Select the **Display Unmapped Tokens in Output Document** check box. If you use tokens, this setting identifies the unmapped tokens in the generated document. Otherwise, the unmapped tokens are ignored in the generated document.
12. Optional: Select the **Extract Embedded Template Token** check box. If you have embedded templates in this template that use tokens, you must select this checkbox to ensure that those tokens are extracted in the generated document. Otherwise, you receive errors. For details about embedded templates, see [Creating an Embedded Template Section in Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_embedded_template_section_in_document_template_designer_382612.htm&release=264.0.0&type=5 "Embedded templates are useful when creating product-specific terms and conditions. You can create a Vlocity Web Template to use within another Vlocity Web Template. The template that contains the embedded template is the parent template.").
13. From the **Usage Type** list, select what this template is used for such as Contract, Opportunity, Order, Quote, or Asset. For example, to use this template for contracts, select **Contract**.
14. Select the **Document Generation Mechanism**.
15. Select the **PDF Generation Mechanism**.
16. To restrict a template to specific contract types, follow these steps:
    1. Clear the **All Contract Types** checkbox.
    2. Search for the appropriate contract type.
17. Drag the .docx or .pptx file from your computer into the document template designer, or click **Browse** to find the .docx or .pptx file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Don't enable content control while designing a new .docx template.
    
    ![Start new template screen. Template settings shown on left. Attach File area shown to the right. Save Template Details is a blue button at the top right of the screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_doctemplate_dragnewwordtemplate.jpg)
18. Click **Save Template Details**.
    
    After you activate the Vlocity Document Template, you can’t delete the Microsoft Word or PowerPoint file associated with it.
19. Optional: If you want to use this template as the default template for your contracts, complete these steps.
    1. Using the App Launcher, open **Contract Types**.
    2. Click the Default contract type.
    3. On the **Contract Type** record detail page, in the **Contract Type Settings** related list, show all the settings.
    4. Next to **DefaultTemplateName**, click **Edit**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
        
        Note
        
        If you don't see that setting, you can manually add it. Click **New**, and in the **Feature Name** field, enter **DefaultTemplateName** and continue with this procedure.
    5. In **Setup Value**, enter the name of the custom document template.
    6. Click **Save**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8edcf9c9efb0adc2072ef8d192e64683ad4a4ccedd816b069d8737c210bf842
title: Test a Microsoft Word or Microsoft PowerPoint Template by Using Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_test_a_microsoft_word_or_microsoft_powerpoint_template_by_using_data_380679.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_test_a_microsoft_word_or_microsoft_powerpoint_template_by_using_data_380679.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 432795095992695ada55f3626a7c67753b7b058a691fcf5c9dbd2f648da4b0fe
description: Test Template feature lets you quickly preview Microsoft Word .docx and Microsoft PowerPoint .pptx document templates by using actual data.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Test a Microsoft Word or Microsoft PowerPoint Template by Using Data

Test Template feature lets you quickly preview Microsoft Word .docx and Microsoft PowerPoint .pptx document templates by using actual data.

Ensure that you specify the mapping Omnistudio Data Mapper and extract Data Mapper or Custom Class in the document template. The Test Template button opens the docGenerationSample/singleDocxLwc Omniscript. The singleDocxLwc Omniscript requires either an object ID, Account ID, Contract ID, or Quote ID.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

LWC Omniscripts and their associated Data Mappers are available in the Install DocGenerationSampleLwc datapack; import these assets when you either install or upgrade. For more information, see [Post-Installation Steps for Vlocity Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_installation_steps_for_vlocity_contract_lifecycle_management_351714.htm&release=264.0.0&type=5 "After you install a new release of ​Salesforce Industries Communications, Media, and Energy, Vlocity Health, or Vlocity Government, you must complete post-installation steps for Vlocity Contract Lifecycle Management.") and [Post-Upgrade Steps for Vlocity Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_upgrade_steps_for_vlocity_contract_lifecycle_management_360680.htm&release=264.0.0&type=5 "After you upgrade to a new release of ​Salesforce Industries Communications, Media, and Energy, Vlocity Health, or Vlocity Government, you must complete post-upgrade steps for Vlocity Contract Lifecycle Management.") instructions for Contract Lifecycle Management.

Activate the TestDocxGenerationLWC Vlocity Action so that when you click the Test Template button, the .docx or .pptx template calls the TestDocxGenerationLWC Vlocity Action and navigates to the target URL.For more information, see [Vlocity Actions](https://help.salesforce.com/s/articleView?id=ind.v_contracts_defining_vlocity_actions_for_contracts_376811.htm&release=264.0.0&type=5 "Document actions are Vlocity Actions of link type Document. You can configure all document actions. You can add more filter conditions, change the validation classes and methods, and invoke classes or methods. The actions are defined with the Is Seed Action option is true. You cannot delete or clear them, but you can set them as inactive. You must ensure that any combined filters are valid SOQL.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

The Test Template button is active only if you:

- Attach either the Microsoft Word or Microsoft PowerPoint document template.
- Set Token Mapping as JSON.
- Specify the mapping and extract Data Mappers in the Mapping Data Mapper Bundle Name and Data Extract Data Mapper Bundle Name fields.

To test a Microsoft Word or Microsoft PowerPoint template:

1. In the Document Template Designer, click **Test Template**.
    
    The Enter Object ID window opens.
2. In the Object ID box, enter the object ID.
    
    ![Enter Object ID screen. Object Id is a required field on the right. Left shows first of three steps. Bottom right blue button is Next. Text on left corner reads Save for Later.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_testtemplate_web_2.png)
3. Click **Next**.
    
    The Generation Options window opens. For more information on generation options, see [Using the docGenerationSample/singleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxlwc_omniscript_387185.htm&release=264.0.0&type=5 "This Omniscript generates one document from your Microsoft Word DOCX document templates or your Microsoft PowerPoint PPTX document templates. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.").
    
    ![Generation options Screen. Six drop down items. Last line is text entry for a document title. Blue text on left reads Save for Later. Blue button on right is Next. Far right shows this is second of three steps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_testtemplate_docx_2.png)
    
    The default Document Title is TestDocument. If you don’t provide a document title, the Omniscript picks the Microsoft Word or Microsoft PowerPoint filename.
4. Click **Next**.
    
    The document is generated. The tokens are replaced with the account details.
    
    The previewer shows the document title with the \_test\_datestamp\_timestampextension. For example, TestDocument\_testyearmonthdate\_HHmmss.docx.
    
    ![Generate Document Screen. Shows document name in red outlined box with preview of text below. Buttons on right show Download Word followed by Download pdf.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_testtemplate_docx_3.png)
5. You can download the generated document either in .docx, .pptx, or .pdf format by using the Download Word, Download PPT, or Download PDF button, respectively. The documents download with Document Title as the file name.
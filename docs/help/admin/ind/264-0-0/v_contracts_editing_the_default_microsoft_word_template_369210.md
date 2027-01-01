---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0699bad7117334fa5a6937cc754f45ea8a5e6a0acecf1791ca062acff5d72b45
title: Editing the Default Microsoft Word Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_editing_the_default_microsoft_word_template_369210.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_editing_the_default_microsoft_word_template_369210.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f506327e84c4346ce020611e32a5fec604e83e462ba208dcc32834d93b3f13cb
description: Using Vlocity CLM, you can generate contracts in Microsoft Word format. The Microsoft Word contract document can include headers and footers, repeating logos, and page numbering.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Editing the Default Microsoft Word Template

Using Vlocity CLM, you can generate contracts in Microsoft Word format. The Microsoft Word contract document can include headers and footers, repeating logos, and page numbering.

You can create your own Microsoft Word template or you can edit the default template. The body of the document must contain the placeholder `{@ContractData}`, which will be populated by the generated contract text, when Vlocity CLM generates the contract document.

If you want to [create your own Microsoft Word template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_microsoft_word_or_microsoft_powerpoint_template_380211.htm&release=264.0.0&type=5 "Using Microsoft Word or Microsoft PowerPoint, create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images. You can also include tokens, or variables, to merge data from a JSON source when you generate the document."), you can use the Vlocity Template Designer. Then, change the **DefaultTemplateName** setting to the name of your template.

To edit the default Microsoft Word template:

1. Ensure that the Vlocity CMT unmanaged package is installed. For details, see [Viewing the Namespace and Version of the Omnistudio Vlocity Package](https://help.salesforce.com/s/articleview?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package_8315.htm&type=5).
2. From Setup, in the **Quick Find** box, enter Static Resources.
3. Click **Static Resources**.
4. Find SampleDocxTemplate.
    
    ![SampleDocxTemplate on the Static Resources page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft.jpg)
5. Click **SampleDocxTemplate**.
    
    ![The SampleDocxTemplate page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft_1.jpg)
6. Click **View File** to download the file.
7. Rename the file, giving it a .docx extension.
8. Using Microsoft Word, modify the document. Do not remove the placeholder **{@ContractData}**. Vlocity CLM populates this placeholder with the generated contract text.
9. Upload the document.
    1. On the Static Resources page, click **New**.
        
        ![The Static Resource Edit page, with a Name of CustomContractTemplate and a File of CustomDocxTemplate.docx.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft_2.jpg)
    2. Enter the following information:
        
        - **Name** is the document template name.
        - **Description** is a description of the document template.
    3. From **Cache Control**, select **Public**.
    4. Click **Choose File**.
    5. Find the document template and click **Open**.
    6. Click **Save**.
10. Change the DocxTemplateName setting for the Contract Type.
    1. Go to the Contract Types tab.
    2. Click the Contract Type for which to add the template.
    3. On the **Contract Type** record detail page, in the **Contract Type Settings** related list, show all of the settings.
        
        ![The WordDocxTemplateName setting on the Contract Type: Non Disclosure Agreement page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft_3.jpg)
    4. Next to WordDocxTemplateName, click **Edit**.
        
        ![The WordDocxTemplateName page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft_4.jpg)
    5. In **Setup Value**, enter the name of the custom document template.
    6. Click **Save**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3682d36180bd357d2df356aa6ed402c91845aec206b7bdaf057721c78a00ca08
title: Creating a New Microsoft Word Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_new_microsoft_word_template_369306.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_new_microsoft_word_template_369306.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6e0aa440553563d29175fc15806b27c1879e682508c161674b4d72d8643c6ba
description: You can use your own Microsoft Word template to include header and footer information, logos, and watermarks, and to change the default fonts and formatting.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a New Microsoft Word Template

You can use your own Microsoft Word template to include header and footer information, logos, and watermarks, and to change the default fonts and formatting.

You can create your own Microsoft Word template or you can edit the default template. If you create your own template, a Microsoft Word template must be a .docx file. The body of the document must contain the placeholder `{@ContractData}`, which will be populated by the generated contract text.

To create a new Microsoft Word template:

1. From Setup, in the **Quick Find** box, enter Static Resources.
2. Click **Static Resources**.
3. Click **New**.
    
    ![The Static Resource Edit page, with a Name of CustomContractTemplate and a File of CustomDocxTemplate.docx.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft_2.jpg)
4. Enter the following information:
    
    - **Name** is the name of the document template. You will need this name later, too.
    - **Description** is a description of the document template.
5. From **Cache Control**, select **Public**.
6. Click **Choose File**.
7. Find the document template and click **Open**.
8. Click **Save**.
9. Change the **DocxTemplateName** setting for the Contract Type.
10. Go to the Contract Types tab.
    1. Click the Contract Type for which to add the template.
    2. On the **Contract Type** record detail page, in the **Contract Type Settings** related list, show all of the settings.
        
        ![The WordDocxTemplateName setting on the Contract Type: Non Disclosure Agreement page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft_3.jpg)
    3. Next to WordDocxTemplateName, click **Edit**.
        
        ![The WordDocxTemplateName page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/edit_the_default_microsoft_4.jpg)
    4. In **Setup Value**, enter the name of the custom document template.
    5. Click **Save**.
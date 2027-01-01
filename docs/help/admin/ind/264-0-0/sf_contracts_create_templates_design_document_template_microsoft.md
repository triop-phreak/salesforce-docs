---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 007de456eb3b18b7fc1c34181d99f95e2a3b5b30458d6008907d0d003206909e
title: Create Templates in Design Document Template With Microsoft Word or Microsoft PowerPoint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_templates_design_document_template_microsoft.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_design_document_template_microsoft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3d4341d46a6d1c7b39f6bce9533ae30ae09aa76b25a8d5debf10e142d3468dd
description: To create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images, use Microsoft Word or Microsoft PowerPoint. Salesforce recommends that you create templates in Windows. You can also include tokens or variables to replace tokens with object values when you generate the document. To import the data, you can use a Omnistudio Data Mapper to retrieve large amounts of data (for example, over 1,000 records). After you create a document, create a document template and drag the document file into the document template designer.
products:
  - Salesforce Document Generation
release: "264"
---
# Create Templates in Design Document Template With Microsoft Word or Microsoft PowerPoint

To create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images, use Microsoft Word or Microsoft PowerPoint. Salesforce recommends that you create templates in Windows. You can also include tokens or variables to replace tokens with object values when you generate the document. To import the data, you can use a Omnistudio Data Mapper to retrieve large amounts of data (for example, over 1,000 records). After you create a document, create a document template and drag the document file into the document template designer.

**Prerequisite**: Ensure that the Design Document Templates in Salesforce setting is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note The document generation fails if the curly braces for tokens and tokens within tokens aren’t balanced in the document templates. An instance of an unbalanced curly brace is illustrated in the example: Product Name - `{{product_name1}`.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"><col style="width:50%"></colgroup><thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2327e92">USER PERMISSIONS NEEDED</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2327e95">&nbsp;</th>
            </tr>
          </thead><tbody>
            <tr class="">
              <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d2327e92 ">To create a template:</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2327e95 "><p>DocGen Designer permission set</p><p>AND</p><p>Microsoft 365 Word User permission
                  set</p><p>OR</p><p style="margin-bottom:0;">Microsoft 365 Word Desginer permission set</p></td>

            </tr>
          </tbody></table>

1. Create a document in Microsoft Word or Microsoft PowerPoint.
2. From the App Launcher, find and select **Design Document Template**.
    
    The Design Document Templa list view opens. You can search for existing templates by using the template name.
3. Click **Create Template**.
4. In Template Details, enter these details:
    1. Enter the template name.
    2. Select Microsoft Word or Microsoft PowerPoint as the template type.
    3. Select JSON as the token mapping method.
        
        In Spring ‘24, Salesforce supports only the JSON token-mapping method.
5. In Token Mapping Details, enter the Data Mapper Transform name and Data Mapper Extract name, if you’re using Data Mappers.
    
    This section determines how the template’s tokens are populated. There’s a one-on-one mapping between Data Mappers and document templates designed using the Design Document Template. Existing Data Mappers can be linked to the document template created in the Design Document Template only if those Data Mappers aren’t already associated with other active document template.
6. Select the document template usage type.
7. Upload the Microsoft Word or Microsoft PowerPoint document.
8. Click **Done**.
    
    You can view the document template in the document previewer.
9. Save the document template version.
10. Perform these actions on the template designer:
    - To download the template, click **Download File**
    - To edit the template, click **Open in Microsoft 365**.
    - To activate the template, click **Activate**. After you activate a document template, you can't delete the associated Microsoft 365 Word file.
    - To delete the template, click **Delete** from the dropdown.

See Also

[Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleview?id=ind.doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&type=5)

[OmniStudio Data Mappers](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_dataraptors_45587.htm)
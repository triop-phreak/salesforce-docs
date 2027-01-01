---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f02fee869e246829d7de86dfe933806f4907ae2f7ea712ce33448879962df8ca
title: Create Templates in Design Document Template With Microsoft 365 Word
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_templates_in_design_document_template_with_microsoft_365_word.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_in_design_document_template_with_microsoft_365_word.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac7c86a256a9e2d7eba24c336d8acc49ffd6d7bfdac02a5c696a58ae5c527c2
description: Use Microsoft 365 Word to create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images in the Microsoft 365 editor. You can also include tokens or variables to replace tokens with object values when you generate the document. To import the data, you can use a Omnistudio Data Mapper to retrieve large amounts of data (for example, over 1,000 records). The Document Template object is a container to hold the DOCX or PPTX file.
products:
  - Salesforce Document Generation
release: "264"
---
# Create Templates in Design Document Template With Microsoft 365 Word

Use Microsoft 365 Word to create documents that contain formatted text, including tables of contents, tables, paragraphs, columns, and images in the Microsoft 365 editor. You can also include tokens or variables to replace tokens with object values when you generate the document. To import the data, you can use a Omnistudio Data Mapper to retrieve large amounts of data (for example, over 1,000 records). The Document Template object is a container to hold the DOCX or PPTX file.

**Prerequisite**: Ensure that you completed the integration of Microsoft 365 Azure with Salesforce and the Design Document Templates in Salesforce setting is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note The document generation fails if the curly braces for tokens and tokens within tokens aren't balanced in the document templates. An instance of an unbalanced curly brace is illustrated in the example: Product Name - `{{product_name1}`.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"><col style="width:50%"></colgroup><thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5362e92">USER PERMISSIONS NEEDED</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5362e95">&nbsp;</th>
            </tr>
          </thead><tbody>
            <tr class="">
              <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d5362e92 ">To create a template:</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d5362e95 "><p>DocGen Designer permission set</p><p>AND</p><p>Microsoft 365 Word User permission set</p><p>OR</p><p style="margin-bottom:0;">Microsoft 365 Word Desginer permission set</p></td>

            </tr>
          </tbody></table>

1. From the App Launcher, find and select **Design Document Template**.
    
    The Design Document Template list view opens. You can search for existing templates by using the template name.
2. Click **Create Template**.
3. In Template Details, enter these details:
    1. Enter the template name.
    2. Select Microsoft 365 Word as the template type.
    3. Select JSON as the token mapping method.
        
        In Spring ‘24, Salesforce supports only the JSON token-mapping method.
4. In Token Mapping Details, enter the Data Mapper Transform name and Data Mapper Extract name, if you’re using Data Mappers.
    
    This section determines how the template’s tokens are populated. There’s a one-on-one mapping between Data Mappers and document templates designed using the Design Document Template. Existing Data Mappers can be linked to the document template created in the Design Document Template only if those Data Mappers aren’t already associated with other active document templates.
5. Select the document template usage type.
6. Save the document template version.
7. Click **Open in Microsoft 365**.
    
    When you open the Microsoft 365 editor for the first time, you must follow the guided flow to log in to your Microsoft 365 account.
8. Make necessary modifications to the document template.
9. Save your changes.
10. Click **OK**.
11. Reload the Design Document Template record page.
    
    You can view the file designed in the Microsoft 365 editor in the previewer.
12. Save your changes.
13. You can perform these actions on the template designer:
    - To download the template, click **Download File**
    - To edit the template, click **Open in Microsoft 365**.
    - To activate the template, click **Activate**. After you activate a document template, you can't delete the associated Microsoft 365 Word file.
    - To delete the template, click **Delete** from the dropdown.

#### See Also

- [Ways to Set Up Microsoft 365 and Azure Integration with Salesforce](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integration_ms365_overview.htm&type=5&language=en_US)
- [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&type=5&language=en_US)
- [Design Document Templates in Microsoft 365 Editor](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_connector_for_word.htm&type=5&language=en_US)
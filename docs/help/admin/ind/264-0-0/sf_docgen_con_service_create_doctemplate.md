---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53b12367038064993bb1aea611ecf00aa695a58ce50f3ae1c9ec7f8b1e49e3bb
title: Create a Document Template by Using Context Service for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_create_doctemplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_doctemplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a947b2e4b7fdb89986e8356bcf9e55ab56a3335c371902bc1f18c43dcc81fc98
description: Upload and configure a Microsoft 365, Microsoft Word or PowerPoint template. Then, use Context Service to replace tokens with Salesforce data during document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Create a Document Template by Using Context Service for Document Generation

Upload and configure a Microsoft 365, Microsoft Word or PowerPoint template. Then, use Context Service to replace tokens with Salesforce data during document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15474e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15474e73 ">To create a document template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15474e73 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note Data Transform provides feature parity between Context Service and OmniDataTransform, and can be used alongside Context Service to apply transformations.

Prerequisites:

- To use Context Service in a document template, make sure you’ve created a context definition and context mapping and activated your context definition.
- Make sure you have a Microsoft Word or PowerPoint file ready to associate with the Context Service token mapping method when you create the document template. To include tokens, see [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&type=5&language=en_US).

1. From the App Launcher, open **Design Document Template**.
2. Enter a Name for your template.
3. Choose the **Template Type** (Word or PowerPoint).
4. The default token mapping format is JSON, and Context Service is the default token mapping method.
5. Select the context definition and the associated context mapping.
6. Drag the .docx or .pptx file from your computer to the document template designer, or click **Browse** to find the file.
7. Save your changes.
    
    After you activate the document template, you can't delete the Microsoft Word or PowerPoint file associated with it. You can deactivate the template and change the file associated with the template.
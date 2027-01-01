---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1329676c3da3c64f41933f42c5cd48434a779f2fbbdd3fbd71a5bfed089f8f4f
title: Add a Text Watermark to a Document Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_add_textbased_watermarks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_textbased_watermarks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33688299961774e5db8963e5cd7c2c8cef956fcab8b9c0f2c39e55752b480c37
description: Enhance document security and status visibility by adding a custom watermark to a Microsoft Word template. By using a token inside a text box, you can dynamically display the appropriate label in the generated document. Standard Microsoft Word watermarks found under the Design tab are not supported.
products:
  - Salesforce Document Generation
release: "264"
---
# Add a Text Watermark to a Document Template

Enhance document security and status visibility by adding a custom watermark to a Microsoft Word template. By using a token inside a text box, you can dynamically display the appropriate label in the generated document. Standard Microsoft Word watermarks found under the Design tab are not supported.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5810e83">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5810e86">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d5810e83 ">To create a template:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d5810e86 ">
              <p>DocGen Designer permission set</p>
              <p>AND</p>
              <p>Microsoft 365 Word user permission
                set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Microsoft 365 Word Designer permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

You can only use a template created in Microsoft Word. See [Create Templates in Design Document Template With Microsoft Word](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_in_design_document_template_with_microsoft_365_word.htm&type=5&language=en_US).

1. In your Microsoft Word document template, go to the Header & Footer tab.
2. Insert a token.
    
    Use a token to dynamically control the watermark text without modifying the Word template. For example, you can update the data mapper to switch between DRAFT and FINAL.
    
    1. On the Insert tab, select the Text Box.
    2. Inside the text box, enter {{watermark\_text}}.
    3. Right-click the text box, and select **Format Shape**.
    4. For Shape Fill, select **No Fill**, and for Set Shape Outline, select **No Outline**.
3. Configure the font.
    
    The generated PDF preserves the font style, size, and opacity configured in the DOCX document.
    
    1. Set the font size to a large value, such as 80 points (pt).
    2. Set the font color to light gray to ensure readability of the foreground text.
    3. Use the rotation handle to turn the text box diagonally.
4. Position the text box.
    1. Select the text box, and go to Wrap Text.
    2. Select **Behind Text**.
    3. Drag the text box to the center of the page.
5. Close the header and save your file.
6. Map the token to a value in Salesforce.
    1. From the App Launcher, search for and select **Document Generation Process**.
    2. Select the process record associated with the template. Using the Context Service token-mapping method, locate the Token Data field. Enter the value that you want to appear in place of the token. For example, token data: {"watermark\_text": "CONFIDENTIAL"}.
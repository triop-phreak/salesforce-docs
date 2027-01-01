---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7154a186a53ed7f5aa6d51a8549ad2e4bafc7dcd8945b1a8aafb880148203c25
title: Add the Generate Document Component to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_add_gendoc_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_add_gendoc_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6047698f54dde451f6ec6b08d52a5fd792c0baec936c3d7fc739cdd51774ba9
description: Add the Generate Document Lightning Web Component to a Lightning record page to generate documents directly from the record.
products:
  - Salesforce Document Generation
release: "264"
---
# Add the Generate Document Component to a Record Page

Add the Generate Document Lightning Web Component to a Lightning record page to generate documents directly from the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18777e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18777e71 ">To add the Generate Document LWC:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18777e71 ">
              <p>DocGen User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DocGen Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Configure document templates and data mappings.
- Make sure that the document generation feature is enabled in your org.
- Verify that you have access to the required objects and templates.

For illustration purpose, we use Contract object.

1. From Setup, go to Object Manager and select the **Contract** object.
2. Open Lightning Record Pages.
3. Select an existing record page.
    
    You can also create a page.
4. Click **Edit**.
5. In Lightning App Builder, locate Generate Document in the components list.
6. Drag the **Generate Document** component onto the page.
7. Configure required component properties.
    
    Specify values such as Service Function, Context ID, Document Template ID, and Document Title. Component behavior depends on the configured properties.
8. Merge additional PDFs with the generated document.
    1. Select **Merge PDF** as the Service Function.
    2. Enter a comma-separated list of PDF file IDs in the PDF Document Identifiers List.
        
        The order of IDs determines the final document sequence.
9. Select **Show Generate Button**, and enter a label for the button.
10. Save and activate the page.
    
    You can generate and attach documents directly from the record page.
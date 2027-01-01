---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 877647f10698bc9378151411a4ee70ae32ed0c8c33c2c496618f71fd03152f46
title: View and Manage Your Extracted Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_view_and_manage_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_view_and_manage_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f99d4a6c4c714ba39c38b579ab0fa0ef41062fb20506c9bbb325fa2fb47270fb
description: In the template page, the extracted document appears as a thumbnail with the extraction status details. The auto-extracted fields appear in the Document Fields column. You can change the view of the extracted document pages, and navigate across documents and pages of documents.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View and Manage Your Extracted Document

In the template page, the extracted document appears as a thumbnail with the extraction status details. The auto-extracted fields appear in the Document Fields column. You can change the view of the extracted document pages, and navigate across documents and pages of documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3505e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3505e72 ">To auto-extract fields from custom documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3505e72 ">
              <p style="margin-bottom:0;">System Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

- To expand and view the full page of an extracted document’s page, click the page thumbnail. Expanding a thumbnail also populates the Document Fields column with the fields extracted from the page.
- To navigate between documents, select the document’s name from the dropdown.
- To navigate between the selected document’s pages, use the previous button or the next button.
- To zoom in or out of a document’s page, use the zoom buttons.
- To change the view from thumbnail to a list view, click the thumbnail or list view buttons.
- You can navigate from a document field to the corresponding field mappings and from the field mappings to the corresponding document field.
    
    - To view the fields mapped for a document field, click the field on the document page.
    - To view the document field that corresponds to a set of mapped fields, click the mapped fields’ row.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)
    
    Note For identity documents, the two-way navigation from a document field to the mapped fields and from the mapped fields to the corresponding document field isn’t available.
- To add documents to an existing template, use the append button.
- To remove the mapping of a manually added document field, click the delete icon on the mapping row.
    - If the manually added document field is already mapped in another template, clicking the delete icon resets the mapped target object field. The row with the manually added document field is retained.
    - If the manually added document field isn’t mapped in another template, clicking the delete icon removes the manually added document field as well as the mapped target object field, if any.
- To delete a document from the template, click the delete icon next to the document’s name and save your changes. Deleting a document deletes all the related document field mappings.
- To delete a template and all the related field mappings, click the delete icon at the top. You can’t recover a deleted template.
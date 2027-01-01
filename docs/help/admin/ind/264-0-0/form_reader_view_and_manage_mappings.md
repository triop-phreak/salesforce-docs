---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0ccccc2c8fb4050a6dc7f1a981ba7817f30046666c50402e4127295e88e5364
title: View and Manage Your Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/form_reader_view_and_manage_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.form_reader_view_and_manage_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fcad837cf595595982fc617e0fdcb6ce688f4a6ac88885e543ac7067abe5965
description: In the template page, the extracted document appears as a thumbnail with the extraction status details. The auto-extracted fields appear in the Document Fields column. You can change the view of the extracted document pages, and navigate across documents and pages of a document.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View and Manage Your Templates

In the template page, the extracted document appears as a thumbnail with the extraction status details. The auto-extracted fields appear in the Document Fields column. You can change the view of the extracted document pages, and navigate across documents and pages of a document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Health Cloud, and Public Sector Solutions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Form Reader is available for an additional cost with the Intelligent Form Reader add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2123e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2123e66 ">To auto-extract fields from custom documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2123e66 ">
              <p style="margin-bottom:0;">System Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

- To expand and view the full page of an extracted document’s page, click the thumbnail of the page. Expanding a thumbnail also populates the Document Fields column with the fields extracted from the page.
- To navigate between documents, select the document’s name from the dropdown.
- To navigate between the selected document’s pages, use the previous button or the next button.
- To zoom in or out of a document’s page, use the zoom buttons.
- To change the view from thumbnail to a list view, click the thumbnail or list view buttons.
- You can navigate from a document field to the corresponding field mappings and from the field mappings to the corresponding document field.
    
    - To view the fields mapped for a document field, click the field on the document page.
    - To view the document field that corresponds to a set of mapped fields, click the mapped fields’ row.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_form_reader-264-0-0-production-enus/e3a66ad3-8063-49f7-aeb0-ccf26da680db/images/icon_note.png)
    
    Note For identity documents, the two-way navigation from a document field to the mapped fields and from the mapped fields to the corresponding document field isn’t available.
- To add documents to an existing template, use the append button.
- To remove the mapping of a manually added document field, click the delete icon on the mapping row.
    - If the manually added document field is already mapped in another template, clicking the delete icon resets the mapped target object field. The row with the manually added document field is retained.
    - If the manually added document field isn’t mapped in another template, clicking the delete icon removes the manually added document field as well as the mapped target object field, if any.
- To delete a document from the template, click the delete icon next to the document’s name and save your changes. Deleting a document deletes all the related document field mappings.
- To delete a template and all the related field mappings, click the delete icon at the top. You can’t recover a deleted template.
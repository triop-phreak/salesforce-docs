---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3018eec5d56ce1dab7f58b8bbdebea59a14276754e8bd696023842eb82d624d5
title: Delete Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/docs_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.docs_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5833d3a649f97f3754ba2effba1ec12f41f39a293b3ced44d8d88c9aa962687f
description: When you delete a document, Salesforce stores it in the Recycle Bin.
products:
  - Experiences
release: "264"
---
# Delete Documents

When you delete a document, Salesforce stores it in the Recycle Bin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d49094e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49094e63 ">To delete documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49094e63 ">Delete on documents</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49094e63 ">To restore documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49094e63 ">Delete on documents</td>

          </tr>
        </tbody>
      </table>

To delete a document, click **Del** next to the document on the documents list page. Alternatively, click **Delete** on the documents detail page.

You can restore the document to your document library within that time by clicking **Undelete** from the Recycle Bin.

- You can delete any document in your personal folder and folders with “Public Folder Access” set to “Read/Write.” To delete a document in a public folder with “Public Folder Access” set to “Read Only,” you need “Manage Public Documents” permissions.
- If you delete a document that's included in a letterhead or HTML email template, emails using the letterhead or template display a broken link. You can fix the broken link by removing the document from the Recycle Bin.
- You can't delete a document that's being used as a custom logo in meeting requests. To delete it, you must either select another document to use as a logo or uncheck the option to display a custom logo in meeting requests.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b350b8fc4cd730fad4e7d43a9753de0207a53b4a2ce3e44fa717ca49d61b585
title: Change Document Authors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/docs_author.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.docs_author.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afe692e5994fb7bc4eba5aa0c99f573f610cebcab6c9cc9e010956e439c2ae28
description: Since documents are stored in folders that control user access, documents do not have owners like other types of records, but they do have authors. The author represents the user that originally uploaded the document file.
products:
  - Experiences
release: "264"
---
# Change Document Authors

Since documents are stored in folders that control user access, documents do not have owners like other types of records, but they do have authors. The author represents the user that originally uploaded the document file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d35040e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35040e63 ">To change documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35040e63 ">Edit on documents</td>

          </tr>
        </tbody>
      </table>

To change the author of a document:

1. View the document you want to modify.
2. Click **Change** next to the Author field.
    
    The **Change** link displays only on the detail page, not the edit page. If you do not see the **Change** link, you may not have sufficient privileges to change a document author.
3. Enter a new author name. Alternatively, click the lookup icon to choose from a list of users.
4. Check the Send Notification Email box if you would like to alert the new author of this change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note When you change document authorship, Salesforce does not change the document’s visibility.
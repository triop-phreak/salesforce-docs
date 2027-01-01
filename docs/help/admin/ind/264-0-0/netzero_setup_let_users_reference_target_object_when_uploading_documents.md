---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 366bcb89247e4b332c5b8c9ffd3d63b60133d9c39c36c767daa1ecd1d2783e73
title: Let Users Reference the Target Object When Uploading Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_let_users_reference_target_object_when_uploading_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_let_users_reference_target_object_when_uploading_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2dadc02d95d80fb071c3fc07ded7b96c51e65fab1637517fb6f2d73fff6adee
description: Make it easy to reference the target object name that’s used to convert the CSV file data into records.
products:
  - Net Zero
release: "264"
---
# Let Users Reference the Target Object When Uploading Documents

Make it easy to reference the target object name that’s used to convert the CSV file data into records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23474e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23474e72 ">To create page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23474e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for the received document, go to Page Layouts.
2. Click **New**.
3. From the Existing Page Layout dropdown, select **Received Document Layout** and enter a page layout name.
4. Save your changes.
5. From Fields, in the Quick Find box, enter Target Object API Name.
6. Drag the Target Object API Name field to the Information section in the received document details.
7. Save your changes.
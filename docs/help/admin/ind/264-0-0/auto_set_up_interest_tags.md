---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 808d9edd027cebdb05f85c6c590abaf585eb902dab5bdefbc4d83476a4fa3378
title: Set Up Interest Tags for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_interest_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_interest_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6afe4a6929fba1520afd95c73b094f2a88caf2fae3534e8ca9a76b28badbaf13
description: Enable Topics and give your users the required permissions to create, edit, and delete interest tags and tag categories.
products:
  - Automotive
release: "264"
---
# Set Up Interest Tags for Automotive Cloud

Enable Topics and give your users the required permissions to create, edit, and delete interest tags and tag categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45863e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45863e63 ">To configure and customize Interest Tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45863e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Topics is a prerequisite for setting up Interest Tags and assigning permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note If your org is using Topics, you can't have interest tag names identical to topic tag names.

1. From Setup, in the Quick Find box, enter Topics, and then select **Topics for Objects**.
2. Select an object where you want to show the Interest Tags component, and then select **Enable Topics**.
3. Repeat this step for all other objects.
4. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
5. Click the profile you're editing.
6. Click **Edit**.
7. In General User Permissions, select the appropriate permissions.
    
    - Assign Topics: Let users add interest tags to records.
    - Create Topics: Let users create interest tags.
    - Delete Topics: Let users delete interest tags.
    - Edit Topics: Let users edit interest tags.
8. Save your changes.
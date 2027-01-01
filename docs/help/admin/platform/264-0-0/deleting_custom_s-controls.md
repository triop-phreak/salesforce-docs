---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 088297ce5fb1757626e428c6c514abb3b1afd78f351039d38d144038cccccfe0
title: Delete Custom S-Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/deleting_custom_s-controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.deleting_custom_s-controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20ec5f3ed3afdfb3b373c6c5ad7ef2bd004c45f858996cb7156de8462ec2c7bc
description: S-controls provide a flexible, open means of extending the Salesforce user interface, including the ability to create and display your own custom data forms.
products:
  - Salesforce Platform
release: "264"
---
# Delete Custom S-Controls

S-controls provide a flexible, open means of extending the Salesforce user interface, including the ability to create and display your own custom data forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28016e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28016e82 ">To create, edit, and delete custom s-controls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28016e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_important.png)

Important Visualforce pages supersede s-controls. Organizations that haven't previously used s-controls can’t create them. Existing s-controls are unaffected and can still be edited.

To delete a custom s-control:

1. First, ensure that the s-control isn’t used by other components: from Setup, enter S-Controls in the Quick Find box, then select **S-Controls**, select the s-control, and then click **Where is this used?**.
2. Click **S-Controls** again.
3. Click **Del** next to the custom s-control you want to delete.
4. Click **OK** to confirm.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note You cannot delete a custom s-control that is used elsewhere in Salesforce. Deleted s-controls do not go into the Recycle Bin.
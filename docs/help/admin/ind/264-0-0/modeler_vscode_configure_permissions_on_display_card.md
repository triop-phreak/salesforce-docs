---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85ca3368fdcc20f3918244f4648e26aee06b2e0c0d61d452742da0835d0ea06d
title: Configure Permissions on Display Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_configure_permissions_on_display_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_configure_permissions_on_display_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 596e0b319c4f53f2568b9cae0113e0419442849af5b824982c9b97f149a06f52
description: Assign permissions to Consumer Goods Cloud (CG Cloud) users and system administrators to grant access to visits and tasks.
products:
  - Consumer Goods
release: "264"
---
# Configure Permissions on Display Card

Assign permissions to Consumer Goods Cloud (CG Cloud) users and system administrators to grant access to visits and tasks.

### Required Editions

The CG Cloud offline mobile app honors Salesforce platform permissions. If a sales rep doesn’t have access to objects or fields in Salesforce, the synchronization of objects or fields to the mobile app fails. Missing permissions can result in missing objects or fields from the CG Cloud offline mobile app. Use permission sets to configure object permissions in CG Cloud. Set the field permissions in profiles. Assign read and write permissions to CGCloud\_User\_Profile and to the System Administrator on the new fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69942e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69942e66 ">To configure permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69942e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Here are the steps to set the permissions at an object level.

1. From the permission sets setting, click **CGCloud Sales User** | **Object Settings**, and then select **Display**.
2. Click **Edit**.
3. In Object Permissions, select the create, edit, read, and delete permissions.
4. In Field Level Security (FLS), make sure all fields are part of the Display Layout.
5. On the Display object, assign create, edit, read, and delete permissions to the system administrator user.
    
    If you use custom permission sets, make sure you merge the Consumer Goods Cloud permissions.
6. Configure the field set permissions of the sales rep. Give the sales rep read access to all the fields in the Display object. Give the sales rep edit access to all the fields except Created By and Last Modified By.
7. Review the system administrator profile permissions. Give the system administrator read and edit access to all the new fields of the Display object.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3d3cee137bd076892979146532fbeba75d96e51e177eec1f8675c3b349823cb
title: Edit a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_groups_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30738f13299f787e8516859be2ef43380d8dd179189dfd9736651b098e6898db
description: Rename an internal group or add and remove its members to keep group-based access to folders and files up to date as your team changes. You can edit internal groups, but Salesforce SSO groups are read-only.
products:
  - Data 360
release: "264"
---
# Edit a Group

Rename an internal group or add and remove its members to keep group-based access to folders and files up to date as your team changes. You can edit internal groups, but Salesforce SSO groups are read-only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9361e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9361e55 ">To edit groups in <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9361e55 "><span>Apromore</span> Manage Users</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Salesforce groups sync from your identity provider and are read-only in Apromore. When you open a Salesforce group, the group name field and the **Add user** and remove-user controls are unavailable, and Apromore shows the tooltip **Salesforce groups cannot be edited**.

1. From the Apromore Portal, go to Settings, and then select **Manage users**.
2. On the User Manager page, click **Groups**.
3. On the Groups page, select the internal group that you want to edit, and click the Edit icon.
4. Update the group name, and add or remove users.
5. Save your changes.
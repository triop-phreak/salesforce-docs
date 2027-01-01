---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64618e94f2c85e3ec5a6430bdc9577cf5ab3881055bf2bb08a73a5b2a7c1112d
title: View the Public Group Access Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/public_group_access_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.public_group_access_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52323c763aded7972ac466a1a8d4a688ee5c59911bf124d20a0c5891941a2636
description: With the Public Group Access Summary, see the sharing rules, report and dashboard folders, and list views where this public group is used to grant access. You can also see the other public groups that it’s added to. The public group can be referenced in other features not listed in this summary.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View the Public Group Access Summary

With the Public Group Access Summary, see the sharing rules, report and dashboard folders, and list views where this public group is used to grant access. You can also see the other public groups that it’s added to. The public group can be referenced in other features not listed in this summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23376e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e75 ">View the Public Group Access Summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23376e75 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Public Groups, and then select **Public Groups**.
2. Select a public group and click **View Summary**.
3. To see where the public group is referenced and the level of access its assigned members receive, click the various tabs. You see these features, which are shared with the public group directly or indirectly through nested groups.
    
    - Owner-based sharing rules
    - Criteria-based sharing rules
    - Report & dashboard folders
    - List views
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note The Included in Public Groups tab displays the other public groups that this public group is added to.
4. To sort objects for sharing rules and list views, click the **Object Name** dropdown list.
5. To view sharing rules and list views for all objects, click the **Object Name** dropdown, in the owner-based sharing rules, criteria-based sharing rules, and list views tabs.
6. To manage public group membership, add or remove members in the All Public Group Members section. For more information, see [Manage Public Group Membership](https://help.salesforce.com/s/articleView?id=platform.manage_public_group_membership.htm&release=264.0.0&type=5 "In public groups, you can assign and remove members such as users, other groups, roles, and portal roles. Where you manage public group membership depends on the type of updates that you’re making.") in Salesforce Help.
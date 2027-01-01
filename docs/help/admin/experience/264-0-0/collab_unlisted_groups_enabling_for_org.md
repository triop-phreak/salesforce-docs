---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 730be4ea41361223fac490a7701348c68e865bb2522588d33ad5e76f15e66968
title: Enable Unlisted Chatter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_unlisted_groups_enabling_for_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_unlisted_groups_enabling_for_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50f82a3b10cd40ef3563111c2720ef29b832e6d255cbdb2711143d8f821b0a86
description: Enable unlisted groups for your organization to help users collaborate more privately in Chatter.
products:
  - Experiences
release: "264"
---
# Enable Unlisted Chatter Groups

Enable unlisted groups for your organization to help users collaborate more privately in Chatter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55500e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55500e83 ">To enable permission for profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55500e83 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Unlisted groups offer more privacy compared to private groups. Only group members and users with the Manage Unlisted Groups permission can access unlisted groups in list views, feeds, and search results. By default, unlisted groups aren’t enabled for your organization. Review the limitations of unlisted groups, before you enable this feature in your organization.

1. From Setup, enter Chatter in the Quick Find box, then select **Chatter Settings**.
2. Click **Edit**.
3. Select **Enable Unlisted Groups**.
    
    A message with important information appears, giving you more detail about enabling unlisted groups in your organization.
4. In the highlighted message, select the checkbox next to **I want to enable unlisted groups and understand that I may need to update Apex/Visualforce code in my organization**.
5. Click **Save**.

Any user can create an unlisted group. Unlike private groups, users with the View All Data or Modify All Data permission can’t view or update unlisted groups unless they’re members. To allow non-members to view and modify unlisted groups, assign the Manage Unlisted Groups permission to them via their profile or permission set.

#### See Also

- [Unlisted Group Limitations](https://help.salesforce.com/s/articleView?id=experience.collab_group_unlisted_limitations.htm&release=264.0.0&type=5 "Before you decide to enable unlisted groups in your organization, consider these limitations.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38a028ee0470a0f77fe73cc484f438060dd105a492c373e57cae4b3b3a723cd4
title: Remove Records from Chatter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_records_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_records_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec89e51230fcedb5fe02a3613358a3810c5eafb260b23e4da69650a928b6596a
description: Remove the records that you no longer use from your Chatter groups.
products:
  - Experiences
release: "264"
---
# Remove Records from Chatter Groups

Remove the records that you no longer use from your Chatter groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7012e80">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7012e80 ">To remove group records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7012e80 ">
              <ul>
                <li>Read on the object</li>

                <li>Access to the group</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Anyone with access to a record in a group can remove it from the group.

1. On the group detail page, click **Show All** next to the Group Records list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note The group records list appears on the group detail page only if your administrator lets you add existing records to groups.
2. Optionally, select an option from the **Filter By** list to view records of that type.
3. Find the record that you want to remove, then click **Remove** next to the record’s name.

Removing a record from a group deletes the group-record relationship. It doesn’t remove the record itself. You can restore the group-record relationship from the Recycle Bin.
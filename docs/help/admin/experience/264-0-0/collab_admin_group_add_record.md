---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9efd63019aed1b3d51f95495078ea6dc4809421ac5295d0d5054cd2a71deb5c2
title: Add Actions to the Group Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_group_add_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_group_add_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da1f09e1e1245efee4822489407fe52185e85951ff31f1679401d5a3518badd5
description: Customize the group publisher with quick actions and Salesforce mobile app actions.
products:
  - Experiences
release: "264"
---
# Add Actions to the Group Publisher

Customize the group publisher with quick actions and Salesforce mobile app actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8706e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8706e77 ">To customize Chatter group layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8706e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

By default, Chatter groups offer standard actions that are part of the global publisher layout, like Post, File, Link, and Poll. Override the global publisher layout with a customized group publisher layout.

1. From Setup, enter Groups in the Quick Find box, then select Group Layouts.
2. Click **Edit** next to the group layout that you want to customize, or click **New** to create a layout.
3. Click **override the global publisher layout** in the Quick Actions in the Salesforce Classic Publisher section or **override the predefined actions** in the Salesforce Mobile and Lightning Experience Actions section.
    
    Changes to the Quick Actions in the Salesforce Classic Publisher section appear in the full Salesforce site. Changes to the Salesforce Mobile and Lightning Experience Actions section appear in the Salesforce mobile app and Lightning Experience. In groups that allow customers, the publisher shows only standard actions.
4. Drag actions between the palette and the publisher layout to add, remove, and reorder actions.
5. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example

Add the Announcement and Add Record actions to the group publisher.

![Group publisher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_admin_publisher_layout.png)

Now users can select this action directly in the publisher.

![Chatter group custom publisher layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_group_publisher_actions.png)
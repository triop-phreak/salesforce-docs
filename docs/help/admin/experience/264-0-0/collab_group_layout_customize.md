---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 225d57bf5d8e398196c8d438b08d976fa34684a75fcd5a5424874fdbb3a081ec
title: Customize the Chatter Group Layout and Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_layout_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_layout_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61a4b466f4c7fa072d57ec70fefae2c21184d81e6df81784befb1dbbe08c1800
description: Add and remove fields, buttons, look-ups, and related lists to change the layout of groups.
products:
  - Experiences
release: "264"
---
# Customize the Chatter Group Layout and Publisher

Add and remove fields, buttons, look-ups, and related lists to change the layout of groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24061e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24061e84 ">To customize Chatter group layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24061e84 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Group Layouts in the Quick Find box, then select **Group Layouts**.
2. Click **Edit** next to the group layout that you want to customize, or click **New** to create a layout.
3. From the palette on the top of the page, drag fields, buttons, and other user interface elements. Drag these elements to different sections to add them to the group layout. To remove elements from the layout, drag them back to the palette. To make sure your action works in the Salesforce mobile app and Lightning Experience, be sure the following are in your group layout:
    
    - Post
    - Announcement (announcements aren’t available in the Salesforce mobile app)
    - File
    - Poll
    - Edit Group
    - New Group Member
    - Manage Notifications
    - Delete Group
    - Leave Group
    
    All group layout changes affect the Salesforce mobile app and Lightning Experience. Group publisher changes appear everywhere. For example, imagine that you delete the Files related list or a field in the Group Details section. Your changes appear only in the app and Lightning Experience. They don’t appear in Salesforce Classic.
4. To save the layout, click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example Let’s allow group owners and managers to archive and activate groups from the Salesforce mobile app and Lightning Experience. Drag the Archive field to the Group Detail section.

![Editing a group layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_admin_group_layout.png)

To assign group layouts by user profiles, click **Page Layout Assignment** on the group layout list view.
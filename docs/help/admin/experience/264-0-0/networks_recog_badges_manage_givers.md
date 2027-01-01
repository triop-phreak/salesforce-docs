---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0387cdc6fb36602df3f197398abb56c1f38d307a1d42ae616a0108952a0a3b6
title: Manage Who Can Assign a Specific Recognition Badge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_recog_badges_manage_givers.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_recog_badges_manage_givers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 138575cef30ebe19bec232d9aa0fe98e68fc5dcc8f92a0ee7dccb5798b06b77a
description: Controlling who can assign a recognition badge helps make sure the right badges are awarded to the right members. For example, you can set it up so that only community managers can assign MVP and VIP badges.
products:
  - Experiences
release: "264"
---
# Manage Who Can Assign a Specific Recognition Badge

Controlling who can assign a recognition badge helps make sure the right badges are awarded to the right members. For example, you can set it up so that only community managers can assign MVP and VIP badges.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118579e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118579e64 ">To create recognition badges:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118579e64 ">Create Custom Badge Definitions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118579e64 ">To manage your recognition badges:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118579e64 ">
              <p>Create And Set Up Experiences</p>
              <p>AND</p>
              <p>Moderate Chatter</p>
              <p>OR</p>
              <p>Manage
                Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Moderate Chatter</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118579e64 ">To manage badges created by someone else:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118579e64 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Moderate Chatter</p>
            </td>

          </tr>
        </tbody>
      </table>

By default, recognition badges are available to everyone with permission to assign badges. To be able to select specific givers, make sure to deselect **Public** when you create or edit the badge.

1. In Experience Workspaces, click the Gamification tile.
2. Click the dropdown and the end of the badge’s row, and click **Manage Badge Givers**.
3. In the window, search to add the users or public groups you want to have permission to assign badges.
    
    ![Manage givers dialog showing user search.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/recog_badges_manage_giver_user.png)
    
    ![Manage giver list showing group in search.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/recog_badges_manage_giver_group.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Only those users with the Assign Recognition Badges in Experience Builder Sites permission are available. You can remove members from the list by clicking the X by their name.
4. Click **Save**.
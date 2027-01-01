---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4901142d0191f995b745a0108e43bd33d925bdfd1de558a9a92c1d312f6623c5
title: Create a Mission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_missions_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_missions_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe965d5f5875c10c54d98cc944b3c239c9f86012c3cf1ce288986b5131ec85d
description: Create a mission, choosing an action, threshold, and badge, to automatically give badges to your members.
products:
  - Experiences
release: "264"
---
# Create a Mission

Create a mission, choosing an action, threshold, and badge, to automatically give badges to your members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98066e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98066e64 ">To create recognition badges:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98066e64 ">Create Custom Badge Definitions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98066e64 ">To manage your recognition badges:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98066e64 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98066e64 ">To manage badges created by someone else:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98066e64 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Moderate Chatter</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- To use Missions, set up Recognition Badges.
- Members only receive a mission badge once. If a member received the badge before a mission was set up, they won’t receive it again.
- Missions count activities that occurred before the missions were set up. When you set up missions for the first time, click **Reset Activity Count** to restart the count for all activities. Be careful about resetting the counts after you have missions established, though, as the reset will erase all of your members’ progress toward earning badges.

1. In Experience Workspaces, click the Gamification tile and go to the Missions section.
2. Click **New**.
3. Give the mission a name and a description.
    
    ![New mission dialog box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/missions_new.png)
4. Select the action that the member performs.
5. Enter the threshold, which sets the total number of actions a member must repeat to earn the badge. The threshold doesn’t repeat and badges are earned once. For example, if you set the threshold to 10, the member will receive the badge after completing the 10th action, but not the 20th.
6. Choose your preferred badge and save your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip To make a badge available for missions, in the Recognition Badges section, create or edit a badge and select **Mission Badge**.
    
    As a best practice, use the badge’s name and description to explain how the user can earn it.
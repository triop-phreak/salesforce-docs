---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 346f007c32ccb47da7b8855649f19cfdbdd9f667f7c4a754bcd1aa9037c88946
title: Configure Who Can Create Recognition Badges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_recog_badges_config_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_recog_badges_config_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a6eee4d51d87198a81aea7e4d727e2daabbd689105ac8b153d1b8f838396b24
description: Use permission sets, our recommended method, to choose which members can create recognition badges. Restricting who can do so helps control the number of badges in your site and maintains the value of a badge.
products:
  - Experiences
release: "264"
---
# Configure Who Can Create Recognition Badges

Use permission sets, our recommended method, to choose which members can create recognition badges. Restricting who can do so helps control the number of badges in your site and maintains the value of a badge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35034e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35034e64 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35034e64 ">“Manage Profiles and Permission Sets”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35034e64 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35034e64 ">“Assign Permission Sets”</td>

          </tr>
        </tbody>
      </table>

Say that you create a recognition badge to be given to MVPs. Restricting who can create badges helps eliminate the risk of having multiple MVP badges. Restricting who can give the badge to, say, community managers helps make sure only those members who are truly MVPs receive recognition for it.

1. First, set up the permission set for creating badges. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Enter your permission set information. Name the permission set “Create Custom Badge Definitions.”
4. Click **System Permissions** and then click **Edit**.
5. To add the permissions for creating a badge, select **Create custom Badge Definitions** permission.
6. Select **Manage Assignments** and add those users you want to let create badges.
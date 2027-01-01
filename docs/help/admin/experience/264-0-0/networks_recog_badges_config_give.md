---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdf32d04436f4411cbfe9f794a258b9ec4c3a1343ee150f15d8d19868b1073da
title: Configure Who Can Assign Recognition Badges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_recog_badges_config_give.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_recog_badges_config_give.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8379170fa7895e7fdc9e74a3aa6fa6d4bf03b79ea56ffe9166aee7c3ac8c62b8
description: Use permission sets, our recommended method, to choose which members can assign recognition badges. Restricting who can do so helps control the number of badges in your site and maintains the value of a badge.
products:
  - Experiences
release: "264"
---
# Configure Who Can Assign Recognition Badges

Use permission sets, our recommended method, to choose which members can assign recognition badges. Restricting who can do so helps control the number of badges in your site and maintains the value of a badge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59397e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59397e64 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59397e64 ">“Manage Profiles and Permission Sets”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59397e64 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59397e64 ">“Assign Permission Sets”</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note It’s currently not possible for users with a Customer Community or Customer Community Login license to assign a private badge. Only internal users or users with the following licenses, and with the **Assign Recognition Badges in Experience Builder Sites** permission, can assign a private badge:

- Customer Community Plus
- Customer Community Plus Login
- Partner Community
- Partner Community Login

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Buttons for assigning badges appear in two places on the member’s profile. If after following the steps below, your approved users don’t see the Give button at the top of a member’s profile, under Settings, go to Users. Edit the User Page Layout and add the Give Badge action in the Salesforce Mobile and Lightning Experience Actions section.

1. First, set up the permission set for creating badges. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. Enter your permission set information. Name the permission set “Assign Recognition Badges in Experience Builder Sites.”
4. Click **System Permissions** and then click **Edit**.
5. To add the permissions for assigning a badge, select **Assign Recognition Badges in Experience Builder Sites** permission.
6. Select **Manage Assignments** and add those users you want to let assign badges.
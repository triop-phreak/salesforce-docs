---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7213e1d70b096ebcc2be91e702ad0f8f5521d0151b0449749f6791a06793b819
title: Display the Full List of Assigned Recognition Badges on a Member’s Profile Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_recog_badges_user_profile_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_recog_badges_user_profile_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad483749158275b93e5ac0a2b8513c1484ade477b54902c5e9832d22ec20dc58
description: Edit the user profile layout to display the full list of assigned recognition badges on a members’ profile page.
products:
  - Experiences
release: "264"
---
# Display the Full List of Assigned Recognition Badges on a Member’s Profile Page

Edit the user profile layout to display the full list of assigned recognition badges on a members’ profile page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31286e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31286e64 ">To update the user profile layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31286e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to **Users** under **Customize**. Select **Page Layouts**.
2. Click **Edit** next to User Profile Layout.
3. Click **Related Lists** and drag **Recognition** to the Related Lists section of the page layout.
    
    ![Layout properties page with Related Lists open and Recognition dragged onto the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/recog_badges_profile_layout.png)
4. Click **Save**.
5. Each site’s guest users have a discrete user profile. To find out which user profile layout to update, go to Experience Builder in the site you’re working on.
6. Click **Settings** and select the link to the guest user profile.
7. Repeat steps 1–4 for that user profile layout.
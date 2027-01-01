---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e18738f8f56f6af46b109fc09c3481f32124611387dfce9a3fbb207d35ad75ba
title: Assign a Default Experience to a User Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/network_affinity.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.network_affinity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93cb70263b9c5ba573b758401bde34cb8fdd136c092a563c4ec887b677ec5763
description: Assign a default experience to a user profile to associate that profile with a specific community, portal, or site. Any links in the notification lead back to the default experience—no more news from nowhere.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Assign a Default Experience to a User Profile

Assign a default experience to a user profile to associate that profile with a specific community, portal, or site. Any links in the notification lead back to the default experience—no more news from nowhere.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning communities, portals, and sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58668e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58668e72 ">To assign a default experience to a user profile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58668e72 ">
              <p>Chatter Enabled</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

Assign a **Default Experience** value in Setup through Profiles.

1. In Setup, enter Profiles in the Quick Find box, then click **Profiles** in your results.
2. Click the name of the profile you want to change.
3. In the Default Experience section, click **Edit**.
4. Select an experience from the **Experience** list.
5. Click **Save**.
    
    All members who are assigned the user role are associated with the selected default experience. When they receive email notifications about network-agnostic objects, like accounts, cases, leads, and opportunities, links in the notification emails lead back to the default experience. If the default experience is not assigned to a site, then notifications for internal users from network-agnostic objects default to the the internal org. When they receive their new-user email or notifications about password resets, links in those messages also lead back to their default experience.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 415baa4905d7251bcfb60843dd365390e2dc318ce31445d742744219a0e9cb81
title: Set Custom Site Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_custom_community_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_custom_community_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f757247da56792a6160c14c19a113375d621712520eaf9b8508efb338f4f9221
description: Experience Cloud site members are typically assigned the role of partner, customer, or employee. However, you can create custom roles for users that replace standard ones. You can also choose to display the member’s company name in place of a role.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Custom Site Roles

Experience Cloud site members are typically assigned the role of partner, customer, or employee. However, you can create custom roles for users that replace standard ones. You can also choose to display the member’s company name in place of a role.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Custom site roles can only be assigned to authenticated users. This feature is not available for unauthenticated or guest users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39801e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39801e75 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39801e75 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND View Setup and Configuration AND an experience admin,
                  publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39801e75 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39801e75 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To create custom roles Experience Cloud sites:

1. From Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**. Click **Workspaces** for the site you’d like to access.
2. Under **Administration**, click **Members**.
3. Under **Site Role**, select **Custom**.
4. Enter the new name you want to use instead of the role name. You can replace any or all of the names. You can even remove a role by deleting the role name.
5. Click **Save**.
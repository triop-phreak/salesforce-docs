---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5258fa6fb16121f6116cb426c7517a452b878276f311f910d66cde3fe89d03f5
title: Control Manual Sharing for User Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_sharing_owd_user_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_user_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c7492beadbaba4b1677cd112afed627d57d7aa9c2a1ad99d3988b8bf737e86c
description: Enable or prevent users from sharing their own user records with other users across the organization.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Control Manual Sharing for User Records

Enable or prevent users from sharing their own user records with other users across the organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23746e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23746e75 ">To enable or disable manual user record sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23746e75 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

You can control whether the Sharing button is displayed on user detail pages. This button enables a user to grant others access to the user’s own user record. You can hide or display this button for all users by following these steps.

1. From Setup, in the Quick find box, enter Sharing Settings, then select **Sharing Settings**.
2. Click **Edit** in the Organization-Wide Defaults area.
3. Select the **Manual User Record Sharing** checkbox to display the Sharing button on user detail pages, which enables users to share their records with others. Or deselect the checkbox to hide the button, which prevents users from sharing their user records with others.
4. Click **Save**.

When the organization-wide default for users is set to Public Read Only, users get read access to all other user records, can see those users in search and list views, and can interact with those users on Chatter and Experience Builder sites.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example For example, a partner user wants to collaborate with the sales representative in a community or forum. If you’ve disabled the Site User Visibility checkbox in the Sharing Settings page, site users can only be seen by themselves and their superiors in the role hierarchy. You can use manual sharing to grant the partner user read access to the sales representative by using the Sharing button on the sales representative’s user detail page. This access enables both parties to interact and collaborate in sites.
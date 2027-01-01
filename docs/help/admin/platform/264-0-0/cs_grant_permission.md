---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a231163987fc38880f6d14dc6c5fa25ef96c83b11ed50cee605ae580498ca804
title: Grant Permissions on Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/cs_grant_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.cs_grant_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 584671d1aa918814a05aa5f9da9449fea284469521e5f7ecb9d7ee8b89c68f3e
description: By default, access to custom settings is limited through the Restrict access to custom settings org-wide preference. Admins can grant API Read access through profiles and permission sets to users without the Customize Application permission.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Grant Permissions on Custom Settings

By default, access to custom settings is limited through the Restrict access to custom settings org-wide preference. Admins can grant API Read access through profiles and permission sets to users without the Customize Application permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Developer</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions.
              </p>
              <p style="margin-bottom:0;">Packages aren’t
                available in <strong>Database.com</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Schema Settings in the Quick Find box, and make sure that the Restrict access to custom settings org permission is enabled.
2. Enter User Management Settings in the Quick Find box, and enable **Enhanced Profile User Interface**.
    
    This setting provides a uniform and streamlined interface, but isn’t a requirement for granting permissions.
3. Enter Profiles or Permission Sets in the Quick Find box.
4. Click the name of the profile or permission set that you want to edit.
5. Click **Custom Setting Definitions**.
6. Click **Edit**.
7. Add the custom setting to the **Enabled Custom Setting Definitions** list.
8. Click **Save**.
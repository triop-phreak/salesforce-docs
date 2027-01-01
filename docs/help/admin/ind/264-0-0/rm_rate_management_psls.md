---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3822d9f7a4c644ce079fab17e737c548181ba35b46364f7d1baa94f83bba78d5
title: Rate Management Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rate_management_psls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rate_management_psls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 442e7a702449bd1ccf47fc9f91ca425aaca2c1eb279232339cc4e17f11d4ca16
description: Manage the Rate Management functionality easily and securely by using permission set licenses. Add permissions so that specific user personas can complete the work that's assigned to their role.
products:
  - Revenue Cloud
release: "264"
---
# Rate Management Permission Set Licenses

Manage the Rate Management functionality easily and securely by using permission set licenses. Add permissions so that specific user personas can complete the work that's assigned to their role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Create Users and Profiles

To begin, create users for Rate Management. Then assign users the appropriate permission sets. To help you plan, refer to the permission set table for Rate Management.

When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce.

Remember, users can have only one profile, but can have many permission sets assigned to them.

## Assign Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123776e93">PERMISSION SET LICENSE NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123776e96">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123776e99">PERSONAS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SET LICENSE NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d123776e93 ">Rate Management Design Time</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d123776e96 ">Provide create, read, update, and delete access for all design time rate management
              objects. </td>

            <td data-label="PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d123776e99 ">
              <p>Rate Management Admin</p>
              <p style="margin-bottom:0;">Rate Management Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SET LICENSE NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d123776e93 ">Rate Management Run Time</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d123776e96 ">Provide read access for all run time rate management features.</td>

            <td data-label="PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d123776e99 ">
              <p>Rate Management Manager</p>
              <p style="margin-bottom:0;">Rate Management Run Time User</p>
            </td>

          </tr>
        </tbody>
      </table>

To view the count of the Rate Management permission set licenses that are available in your org, go to Company Information in Setup.

If you need permission set licenses in addition to the ones provided by the Rate Management license enabled in your org, contact your Salesforce account executive.

#### See Also

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US)
- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 802c042ef53d189eb8a49c41a83525bcc5330592fd02a3305c94cd9614d45b04
title: Permission Set Licenses, Personas, and User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_usage_management_psls_and_personas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_usage_management_psls_and_personas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ded4c1d50dcf23580a1eb6ef6ff80dcb2253ee5679189b5378f231ba5107e6b3
description: Manage the Usage Management functionality securely with permission set licenses. Assign user permissions to specific user personas to enable them to complete the work that's assigned to their role.
products:
  - Revenue Cloud
release: "264"
---
# Permission Set Licenses, Personas, and User Permissions

Manage the Usage Management functionality securely with permission set licenses. Assign user permissions to specific user personas to enable them to complete the work that's assigned to their role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Create Users and Profiles

To begin, create users for Usage Management. Then assign users the appropriate permission sets. To help you plan, refer to the permissions table for Usage Management.

When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce.

Remember, users can have only one profile, but can have many permission sets assigned to them.

## Assign Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138271e92">PERMISSION
              SET LICENSE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138271e95">User Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138271e98">PERSONAS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138271e101">What Personas Can Do</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="PERMISSION SET LICENSE" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e92 ">Usage Management Design Time</td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e95 ">Usage Management Designer</td>

            <td data-label="PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e98 ">
              <p>Usage Management Admin</p>
              <p style="margin-bottom:0;">Usage Designers</p>
            </td>

            <td data-label="What Personas Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e101 "><a name="um_usage_management_psls_and_personas__ul_rsf_khn_5dc"><!-- --></a>
              <ul id="um_usage_management_psls_and_personas__ul_rsf_khn_5dc">
                <li>Create, read, update, and delete all design time objects</li>

                <li>Read all run time objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SET LICENSE" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e92 ">Usage Management Run Time</td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e95 ">Usage Management Run Time User</td>

            <td data-label="PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e98 ">
              <p>Usage Management Admin</p>
              <p>Usage Designers</p>
              <p>Account Executive</p>
              <p style="margin-bottom:0;">Customers</p>
            </td>

            <td data-label="What Personas Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e101 "><a name="um_usage_management_psls_and_personas__ul_qjp_lhn_5dc"><!-- --></a>
              <ul id="um_usage_management_psls_and_personas__ul_qjp_lhn_5dc">
                <li>Create, read, update, and delete all run time objects</li>

                <li>Read all design time objects </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="PERMISSION SET LICENSE" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e92 ">Wallet Management User</td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e95 ">Wallet Management User</td>

            <td data-label="PERSONAS" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e98 ">
              <p>Usage Management Admin</p>
              <p>Account Executive</p>
              <p style="margin-bottom:0;">Customers</p>
            </td>

            <td data-label="What Personas Can Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d138271e101 ">R​ead all design time and run time objects</td>

          </tr>
        </tbody>
      </table>

To view the count of the Usage Management permission set licenses that are available in your Salesforce org, go to Company Information in Setup. If you need permission set licenses in addition to the ones provided by the Usage Management license enabled in your org, contact your Salesforce account executive.

#### See Also

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US)
- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&type=5&language=en_US)
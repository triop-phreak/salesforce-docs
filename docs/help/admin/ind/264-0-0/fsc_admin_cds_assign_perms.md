---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00a7201655a3f228ba161310f62b4309da7bde9f6acd77cd33053ca7d2d9cb34
title: Assign Permissions to Users for Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_assign_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_assign_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 202948c5390a7e1c8892d393cc41e0589023a21cda6ebf9c88d1120d08f5f82b
description: To let users configure and use the Compliant Data Sharing feature, assign them appropriate permission.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Assign Permissions to Users for Compliant Data Sharing

To let users configure and use the Compliant Data Sharing feature, assign them appropriate permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4039e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4039e105 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4039e105 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure that Compliant Data Sharing is enabled for one or more objects in your organization.

Create the permission sets for both using and configuring Compliant Data Sharing before attempting to assign them to users. Also ensure that users have already been assigned the required permission set license.

1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
2. On the Permission Sets Setup page, click the name of the permission set to assign.
3. Click **Manage Assignments**, and then click **Add Assignments**.
4. Select users and then click **Assign**.

#### See Also

- [Create Permission Sets for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_cds_permsets.htm&release=264.0.0&type=5 "Create a permission set for users who configure Financial Services Cloud and Compliant Data Sharing and another permission set for Compliant Data Sharing users.")
- [Enable Compliant Data Sharing for Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_enable_objects.htm&release=264.0.0&type=5 "Turn on Compliant Data Sharing for CRM or Experience Cloud users.")
- [Licenses Overview](https://help.salesforce.com/articleView?id=users_licenses_overview.htm&language=en_US)
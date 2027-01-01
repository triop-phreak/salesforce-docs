---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0154173d1931ffd16c7f23079393fad14b71f09d123b05a7a965a40bffebcc0e
title: Add Users to a Sales Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_sales_org_add_users_to_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_add_users_to_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d006f8819c12ca624fe2d10ff3d066f43ab35ae6a8e9a23db6f687d6f11717
description: Add a user to a sales organization to grant access to its data, and set their working hours and days. Key Account Managers are typically assigned to one org, business admins to several.
products:
  - Consumer Goods
release: "264"
---
# Add Users to a Sales Organization

Add a user to a sales organization to grant access to its data, and set their working hours and days. Key Account Managers are typically assigned to one org, business admins to several.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57649e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57649e66 ">To add a user to a sales organization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57649e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Typically, Key Account Manager (KAM) users are assigned to one sales organization and business admins are assigned to multiple sales organizations.

But, you can assign a KAM to multiple sales organizations, if needed.

At any point in time, a user can log in to only one sales organization, but can still see the data of the other sales organizations that they’re added to. For example, a KAM is assigned to two sales organizations—0001 and 0002. When the KAM is logged in to sales organization 0001, they can still see the customers assigned to sales organization 0002.

1. From the App Launcher, find and select **Sales Organization**.
2. Click a sales organization.
3. In the User related list, click **New**.
4. Select a user.
5. Select the working hours and the working days for the user.
6. Save your changes.
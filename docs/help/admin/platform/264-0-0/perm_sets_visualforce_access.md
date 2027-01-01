---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72a4cb1a64c6f7a98353cccb95e9bf7648def8643d6a21a514d0c6996ba72a43
title: Set Visualforce Page Access in Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_visualforce_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_visualforce_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b9eb741cc202766138c3c15c1da68c9d965bdf068d36ba4f142b73ae70723ce
description: You can specify access to Visualforce pages in permission sets.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set Visualforce Page Access in Permission Sets

You can specify access to Visualforce pages in permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48358e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48358e72 ">To view Visualforce page access settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48358e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select a permission set.
3. Click **Visualforce Page Access**.
4. Click **Edit**.
5. Select the Visualforce pages that you want to enable from the Available Visualforce Pages list and click **Add**, or select the Visualforce pages that you want to disable from the Enabled Visualforce Pages list and click **Remove**.
6. Click **Save**.

#### See Also

- [Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&release=264.0.0&type=5 "Configure object, field, and user permissions as well as other access and feature settings in permission sets.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")
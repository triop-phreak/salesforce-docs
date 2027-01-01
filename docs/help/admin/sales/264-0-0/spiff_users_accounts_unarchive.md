---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944623c87e1e71328b560107ba5a8dc85fd774ee712359756686fc369828d3cc
title: Unarchive a User Account in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_users_accounts_unarchive.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_users_accounts_unarchive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7983924802555c3ebb938c426caa72f3a504f0a31aafdc4555089251a83401eb
description: Archived user accounts stay hidden in the Users table until you filter User status to show archived users. Before you unarchive the account, unhide the User object.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Unarchive a User Account in Salesforce Spiff

Archived user accounts stay hidden in the Users table until you filter User status to show archived users. Before you unarchive the account, unhide the User object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44808e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44808e77 ">To unarchive a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44808e77 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Data Sources: Edit</li>

                <li>Users: Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Click **Data Sources** to bring up all the synced objects in the Spiff instance.
2. On the left, click the **User** object where all user accounts are created.
    
    This shows all current user accounts that aren’t archived.
3. Scroll over to the Archived column, click the menu arrow in the column header, and select **Show Archived Records**.
    
    All archived user accounts will now be visible.
    
    ![Show archived user accounts in Data Sources.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_management_show_archived.png)
4. Scroll down or search to find the user account that must be unarchived.
5. Click the name of the user account to display the user profile page for this account.
6. Turn on **Edit**.
7. Turn on **Make this user visible**.
    
    A popup prompts you to confirm account activation. The **Keep this user's data synced** option is turned on automatically.
8. Click **Archive User** to confirm.
    
    The **Keep this user's data synced** option is turned on automatically.
9. Click **Save**.

Data syncing is turned on.
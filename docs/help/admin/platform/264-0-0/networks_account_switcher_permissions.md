---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6463a5e9b36620eb3cf798c7406afddfa2a93001bfe507343eea3fc52f3bdd90
title: Create the Account Switcher User Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_account_switcher_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_account_switcher_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a9772f933df6b2007fb4fe1f886ea587b4c1167de7a61695feb97a38480b18a
description: Create a permission set that allows an external user to switch to a different account from their account.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create the Account Switcher User Permission Set

Create a permission set that allows an external user to switch to a different account from their account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47359e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">To enable Digital Experiences and create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">To create, customize, or publish an experience AND to create stores and administer
              store settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">
              <ul>
                <li>Create and Set Up Experiences</li>

                <li>View Setup and Configuration</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">To create, edit, and delete profiles or permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">
              <ul>
                <li>Manage Profiles</li>

                <li>Permissions Sets</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47359e66 ">Assign Permissions Sets</td>

          </tr>
        </tbody>
      </table>

The Account Switcher component allows external users to manage members from other accounts. External users with this permission can also make purchases on behalf of other accounts.

You can customize other components that use Account Switcher to drive business logic by using {!CurrentUser.effectiveAccountId} as the attribute value for account Id.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Under Permission Sets, click **New**.
3. Name the permission set Account Switcher User.
4. From the License dropdown menu, select a **Customer Community Plus** or **Partner Community** license.
5. Click **Save**.
6. Under Object Settings, select **Account**.
7. For all Account fields, select **Read Access**.
8. Click **Save**.
9. To add this permission to the external user who is managing an account, scroll down to Systems, and click **System Permissions**.
10. Click **Edit**, and select **Account Switcher User**.
11. Save your changes.
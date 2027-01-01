---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e3104b8f09663437c44bbe35b873c8c694743f6390e46e7b8e995a5cc01a4d4
title: Give Tab Access in Your Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_your_account_grant_tab_access_for_your_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_your_account_grant_tab_access_for_your_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a26feda7ca6960833db338de71560d9698b859cef1c11ba2ef13c3cd3755899
description: The Your Account app allows you to switch between your most frequent account management tasks by using a tabbed horizontal navigation menu. Tab settings determine the visibility of tabs in apps and navigation menus. If user profiles or permission sets don’t have tab visibility enabled, they can’t view the Your Account, Product Catalog, Your Contracts, and Your Invoices tabs. To make sure your team can use Your Account, give them permission to view tabs in their related user profile or permission set.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Give Tab Access in Your Account

The Your Account app allows you to switch between your most frequent account management tasks by using a tabbed horizontal navigation menu. Tab settings determine the visibility of tabs in apps and navigation menus. If user profiles or permission sets don’t have tab visibility enabled, they can’t view the Your Account, Product Catalog, Your Contracts, and Your Invoices tabs. To make sure your team can use Your Account, give them permission to view tabs in their related user profile or permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Starter, Pro Suite, Professional, Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17011e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e40 ">To give tab access in the Your Account app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17011e40 ">Manage Subscriptions in Your Account: Salesforce User permission set</td>
          </tr>
        </tbody>
      </table>

## Enable Tab Access Using Permission Sets

1. From Setup, in the Quick Find box, enter Permission Sets, and then select Permission Sets.
2. Select a permission set you want to give tab access to.
3. In the Find Settings box, enter Your Account for the object name and select it from the list.
4. From the Tab Settings section, select **Available** and **Visible**.
5. Repeat steps 3 and 4 for the Product Catalog object.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

You can also give tab access by creating a new permission set. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).

## Enable Tab Access Using User Profiles

1. From Setup, in the Quick Find box, enter Profiles, and then select Profiles.
2. On the Profiles page, click Edit next to the profile you want to give tab access to.
3. In the Tab Settings section, select Default On for Product Catalog and Your Account.
4. Save your changes.
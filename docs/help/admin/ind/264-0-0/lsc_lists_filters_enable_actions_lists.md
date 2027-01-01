---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a9fb4a1c440ebd49d8f25c0b95c0e0c90a60b58dd9e38d460e0b803cf04ba73
title: Manage Account List and Filter Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_enable_actions_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_enable_actions_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f7f8bdf01c599cf4de115f317bbf3afb4a8264ddf8caf387561458150d595e
description: Choose whether to let users select multiple accounts in the mobile app, export lists and filters, and run bulk actions.
products:
  - Life Sciences
release: "264"
---
# Manage Account List and Filter Actions

Choose whether to let users select multiple accounts in the mobile app, export lists and filters, and run bulk actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Life Sciences Cloud for Customer Engagement Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247925e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e66 ">To configure lists and filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247925e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

## Export Account Lists and Filters on the Web

1. From the App Launcher, select **Admin Console**.
2. Select **Lists and Filters**, and then select **Accounts List Actions**.
3. Select whether apply the settings to all the profiles in your org or to a specific profile.
4. In the List Export section, select **Let users export account lists to CSV files**.
5. Save your changes.

## Turn On Multi-Select Accounts in the Mobile App

1. From the App Launcher, select **Admin Console**.
2. Select **Lists and Filters**, and then select **Accounts List Actions**.
3. Select whether to apply the settings to all the profiles in your org or to a specific profile.
4. In the Bulk Action section, select **Let users select multiple accounts**.
5. Save your changes.

## Turn On Bulk Visit and Email Actions

1. From the App Launcher, select **Admin Console**.
2. Select **Lists and Filters**, and then select **Accounts List Actions**.
3. Select whether to apply the settings to all the profiles in your org or to a specific profile.
4. In the Bulk Action section, select **Let users perform account list actions on multiple selected accounts**.
5. Save your changes.
6. From the App Launcher, select **Admin Console**.
7. Select **Quick and Custom Action Administration**, and then select **Quick Actions**.
8. Verify that the active standard actions for New Visit and Email have the location set to **Search**.
    
    If these actions aren't available, see [Quick and Custom Action Management](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.") to create them with the action names New Visit and Email, and set the location to **Search**.

## Turn On Bulk Update Account Fields and Ratings

1. From the App Launcher, select **Admin Console**.
2. Select **Lists and Filters**, and then select **Accounts List Actions**.
3. Select whether to apply the settings to all the profiles in your org or to a specific profile.
4. In the Bulk Action section, select **Enable users to update their accounts and related records in bulk**.
    
    You can bulk update fields that apply to the account, healthcare provider, provider account territory information, and provider account product information objects. You can update up 10 100 in a single bulk action.
5. Save your changes.
6. To restrict the fields that users can bulk update, from the Object Manager, select an object.
    1. Select **Field Sets**, and then select the system-defined field set **Bulk Update Allowed** (API name: lsc4ce\_\_BulkUpdateAllowed).
    2. Add the fields that users can bulk update.
        
        The fields available for bulk update also depend on the user's object and field-level access.

## Manage Individual Quick Actions in Account Lists and Filters

To create more quick actions, see [Quick and Custom Action Management](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components."). For standard quick actions, set the location to **Search**.
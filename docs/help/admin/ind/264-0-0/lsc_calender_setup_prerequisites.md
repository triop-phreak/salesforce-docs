---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 229ee45f414dd290cf4f4ede02eab6ec86a41ea0ebad2dc1a88f322414aa5c21
title: Prerequisites for Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_calender_setup_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_calender_setup_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b8732bd0a76d7856b607bd768544ffefde696671200c833a1ce5b1b45461a32
description: Before you configure and use Life Sciences Customer Engagement Calendar, complete the required setup tasks for the Account Address, Assessment Tasks, Best Time, Lists and Filters, , and Visits features.
products:
  - Life Sciences
release: "264"
---
# Prerequisites for Calendar

Before you configure and use Life Sciences Customer Engagement Calendar, complete the required setup tasks for the Account Address, Assessment Tasks, Best Time, Lists and Filters, , and Visits features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48966e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48966e68 ">To complete the prerequisite setup tasks for Calendar:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48966e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48966e68 ">To create holidays:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48966e68 ">Manage Business Hours Holidays</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48966e68 ">To set business hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48966e68 ">Manage Business Hours Holidays</td>

          </tr>
        </tbody>
      </table>

## Configure Visit Settings

Prevent the creation of additional visits for the same account on the same day or within a defined period.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Visit Administration**, and then select **Visit Settings**.
3. In Visit Settings, set these values: Visit Conflict Validation Period in Days, Visit Conflict Validation Mode.
4. Save your changes.

## Configure Assessment Tasks Settings

Let your users view assessment tasks on Calendar.

1. From Setup, find and select **Object Manager**.
2. Select **Assessment Task**, and then select Page Layouts.
3. Add the Visible in Planner field to the Assessment Task page layout.
4. Save your changes.

## Configure Filter Settings

Let your users view accounts in their active territory and outside their territory.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Lists and Filters**, and then select **Filters**.
3. In General Settings, select **Let users view all accounts**.
4. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When **Let users view all accounts** is on, Provider Account Territory Info Additional Search Field isn't used. See [Customize Account Search Preferences](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_customize_account_search_preferences.htm&release=264.0.0&type=5 "Customize the appearance and behavior of account search options available to users by configuring settings in the Admin Console. You can do this at the org and profile level.").

## Create Accounts List Configuration

Customize the columns visible to users and enable key preferences based on their business needs.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Lists and Filters**, and then select **Accounts Lists**.
3. Click **New**.
4. Enter the details for all the required fields.
5. Save your changes.

## Other Prerequisites

- [Configure Account Address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_addresses_for_an_account.htm&release=264.0.0&type=5 "Configure how account addresses appear in the accounts list view by using Admin Console. This configuration defines the display format for Contact Point Addresses and Sample Management Addresses, enhancing their visibility for users in critical areas such as the Ship To field on a Sample Order. Optimized address views aid sales representatives in quickly identifying important account locations for better engagement and streamlined workflows.").
- [Configure Best Time for an account address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_set_up_best_time.htm&release=264.0.0&type=5 "Customize the Best Time feature to help sales reps identify the optimal times for contacting healthcare providers (HCPs) at their addresses.").
- [Set up Provider Territory fields](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_provider_territory_fields_on_account_page.htm&release=264.0.0&type=5 "Help sales reps access and manage their assigned provider accounts in the context of the territories that the providers operate in. Customize the provider's account page to show territory-specific information in the account’s dashboard.").
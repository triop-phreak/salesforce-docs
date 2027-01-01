---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59a53c92d85a7f1fbbc27a773348ce51eb15f613866b19c43c2039b5a152bdfc
title: Assign Admin Permissions for Salesforce Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139d31cafa9031ddb83a27441d12bd258a878c999a16a485bd937a4f97966811
description: At least one individual in your org must have admin permissions to manage payment settings and enable features.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Assign Admin Permissions for Salesforce Payments

At least one individual in your org must have admin permissions to manage payment settings and enable features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7334e57">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7334e57 ">To change Salesforce Payments settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7334e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_tip.png)

Tip If you’re setting up a D2C store for the first time, bypass this process and instead let the Commerce Setup Assistant enable and configure Payments for your org. For more information, see [Video: Choose Your Checkout Solution](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_container.htm&type=5&language=en_US) and [Set Up a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&type=5&language=en_US).

1. From Setup, in the Quick find box, enter Permission Sets, then select it from the menu.
2. Click **Payments Administrator** | **Manage Assignments**.
3. Assign the Payments Administrator permission set to individuals who are responsible for configuring Payments features.
4. Enable registered customers to save and manage their payment methods by granting them the Authenticated Payer permission set.
    
    If you’re using Salesforce Payments with a B2B or D2C Commerce store, go to **Setup** | **Permission Set Groups** and add the **Authenticated Payer** permission set to the external buyer or shopper group, for example, Commerce\_Shopper.
5. Go to the Commerce app and select your store.
6. Under Settings, click **Store** | **Buyer Access**.
    1. Assign one or more buyer groups access to the store.
    2. Enable guest access so any customer can browse and make purchases
    3. Enable self-registration so customers can create accounts at your store, and then select which user profiles, permission set groups, account types, and buyer groups can self-register.
7. If you’re using Payments with B2B Commerce, modify the Login & Registration settings for the store’s existing self-registration page and assign buyers the Authenticated Payer permission.
8. Save your changes.

#### See Also

- [Payments Personas and Permissions](https://help.salesforce.com/s/articleView?id=commerce.payments_personas_perms.htm&type=5&language=en_US)
- [Prepare Your Org for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_quick_start.htm&language=en_US)
- [Configure Self-Registration for D2C Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_self_registration.htm&type=5&language=en_US)
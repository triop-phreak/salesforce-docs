---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bd3759f87a6eb14f60534828988e06a58d1494df630a2059dcf390bb54acd78
title: Set Up Wallet View for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_set_up_experience_cloud_for_wallet_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_set_up_experience_cloud_for_wallet_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6df62d0a462f00ab871c6ad504dfefd642605dbaa907d677fbc2917592a31d7
description: Give your customers a way to independently track their balances, usage, and entitlements. To set up the wallet interface, configure the required Experience Cloud security settings and add the Wallet view to your site’s navigation menu. This feature is available to users with Customer Community or Partner Community licenses.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Wallet View for Experience Cloud

Give your customers a way to independently track their balances, usage, and entitlements. To set up the wallet interface, configure the required Experience Cloud security settings and add the Wallet view to your site’s navigation menu. This feature is available to users with Customer Community or Partner Community licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156739e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156739e72 ">To view wallet management dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156739e72 ">Wallet Management User</td>

          </tr>
        </tbody>
      </table>

- **[Add Wallet Components to Record Pages](https://help.salesforce.com/s/articleView?id=ind.um_add_wallet_components_to_record_pages.htm&release=264.0.0&type=5)**  
    Configure record layouts in Experience Cloud to show wallet balances, usage, and entitlement data for your customers.
- **[Set Up Navigation for Wallets](https://help.salesforce.com/s/articleView?id=ind.um_set_up_menu_access.htm&release=264.0.0&type=5)**  
    By using the Billing self-service portal, configure the navigation menu to include the Wallets page.

## Configure Security for External Access

Set up the components and navigation required for external users to view their wallet information in Experience Cloud.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. For both Usage Resource and Binding Object Custom Extension, set the Default External Access to Public Read-Only.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4121d7f8082df1620a56109406c8a7394df644ba4b1c34244492fa941060cbc3
title: Access Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e7c083145a439ad4bc1e1abed905b04103e8401fdf6c5f7f0328d8e231f5785
description: You can access Digital Wallet from the Digital Wallet app or the Your Account app. The Digital Wallet app provides access to all Digital Wallet features.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Access Digital Wallet

You can access Digital Wallet from the Digital Wallet app or the Your Account app. The Digital Wallet app provides access to all Digital Wallet features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: Sandboxes</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15530e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e73 ">To access License Utilization:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e73 ">View License Utilization</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e73 ">To access the Digital Wallet home page and Consumption Cards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e73 ">View Consumption</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e73 ">To use the Your Account app:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e73 ">Manage Billing or the Your Account App admin user permission
            set</td>

        </tr>
      </tbody>
    </table>

Several factors can affect your ability to open Digital Wallet and access its features.

- Digital Wallet tracks sandbox usage, but you access Digital Wallet from a production environment.
- If you’re having trouble accessing Digital Wallet, or don’t see any consumption cards, you’re likely missing a key requirement. See [Troubleshoot Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_troubleshoot.htm&release=264.0.0&type=5 "Find solutions and guidance for common issues you can encounter when using Digital Wallet and its associated features.") and look for your specific scenario.
- If you’re looking for a specific Digital Wallet feature and don't see it, you likely don't have the proper permissions, or the tab isn't visible for the profile to which you're assigned. See [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") for more information, or contact your Salesforce admin for assistance.
- Data 360 governance features are enabled by default for new orgs, but you must create policies to grant data access. Review [Data Governance Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_before_you_begin_data_gov.htm&type=5&language=en_US) to learn more.

From the App Launcher, find and select **Digital Wallet**.

![Access the Digital Wallet app from the App Launcher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-app-launcher.png)

## Digital Wallet Home Page and Left-Side Navigation Menu

The Digital Wallet home page serves as your central hub to monitor and manage your Salesforce investment. Users with the View Consumption permission can view the Digital Wallet home page.

The home page gives you immediate visibility into high-level summaries of your top consumed credits, assigned licenses, and product storage limits.

The left-side navigation menu eliminates tab overload and groups related Digital Wallet features together so you can quickly find what you’re looking for. And it also provides direct access to view billing information, such as invoices and contracts. Which menu options appear on the left-side navigation is determined by the permissions you’re assigned to access Digital Wallet and Your Account features, and if you're granted access to view the tab (left-side menu option).

If you personalize the navigation bar in the Digital Wallet app, Digital Wallet tabs appear in the left-side navigation menu, while the Digital Wallet Home tab and any non-Digital Wallet tabs appear in the navigation bar.

The home page provides quick access to key Digital Wallet and Your Account features:

1. Left-Side Navigation (Digital Wallet): View and monitor your Salesforce usage, manage custom tags, and explore usage trends from the Consumption Analytics dashboard.
2. Left-Side Navigation (Your Account): Access billing management tools to view active invoices, review contracts, and explore partner offers.
3. Consumption Cards: Monitor your highest-consuming products, such as Flex Credits and Data Services, with real-time progress bars indicating remaining entitlements and usage thresholds.
4. License Utilization: Track seat distribution and remaining license percentages across user and permission set licenses to optimize allocation.
5. Consumption Analytics: Analyze historical consumption trends over time to forecast future usage. Access the metric card from the action menu, or open the Consumption Analytics dashboard.
6. Product Limits: Track critical storage capacity and platform limits to prevent service interruptions.
7. Learn about Digital Wallet: Access learning resources and best practices to help you understand and make the most of Digital Wallet features.

![The Digital Wallet app's home page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-home-page.png)

Progress bars use color coding to help you quickly gauge usage thresholds and identify metrics that require attention. Here’s a breakdown of what each color represents.

  
| Bar Chart Color | Percentage of Entitlement Remaining | Description |
| --- | --- | --- |
| Green | 21% or more | You have plenty of entitlements remaining. |
| Orange | 1% to 20% | You’re nearing the purchased limit. |
| Red | 0% or less | You’ve consumed or exceeded your purchased entitlements. |

#### See Also

- [_Salesforce Help_: Manage Your Salesforce Account (Your Account app)](https://help.salesforce.com/s/articleView?id=xcloud.users_checkout.htm&language=en_US)
- [_Salesforce Help_: Manage Your Contracts with the Your Account App](https://help.salesforce.com/s/articleView?id=xcloud.users_manage_contracts_subscription_management.htm&language=en_US)
- [_Salesforce Help_: View and Download Invoices (Your Account App)](https://help.salesforce.com/s/articleView?id=xcloud.users_your_account_pay_invoices.htm&language=en_US)
- [_Application Installation Guide_: Receive Private Offers from AgentExchange Partners](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/appexchange-install-private-offers.html)
- [_Salesforce Help_: Personalize the Navigation Bar in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_tabs_lex.htm&language=en_US)
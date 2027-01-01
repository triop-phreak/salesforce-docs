---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5433e7b630bf0c83170c0d3db02ce9186470e6616295d0985c7e932787f5314
title: Revenue Cloud for Communications Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_revenue_cloud_for_communications_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_revenue_cloud_for_communications_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb17fb52055cad72b0b1b40c2850e5a544ec9502181e405a7d8ca5832074fc99
description: Before beginning the configuration of Revenue Cloud for Communications features, complete the preconfiguration to ensure a smooth and successful setup process. Tailor the sales experience by using permission sets and setup instructions to give each user precise access to the features they need.
products:
  - Communications
release: "264"
---
# Revenue Cloud for Communications Prerequisites

Before beginning the configuration of Revenue Cloud for Communications features, complete the preconfiguration to ensure a smooth and successful setup process. Tailor the sales experience by using permission sets and setup instructions to give each user precise access to the features they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

## Enable Revenue Settings

Give your users access to Revenue Cloud features in your Salesforce org and enable optional features to enhance the sales experience for your reps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d108228e109">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e109 ">To enable Revenue features:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e109 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Revenue Cloud</p>
              </td>

            </tr>
          </tbody>
        </table>

See [Enabling Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&language=en_US).

## Enable Context Service

Give your users access to Context Service objects and features to create and manage context definitions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d108228e174">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e174 ">To turn on Context Definitions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e174 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

See [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US).

## Sync Your Pricing Data

To ensure that the latest information is available in decision tables mapped to a pricing recipe with their usage type set to Pricing, regularly sync your pricing data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d108228e235">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e235 ">To enable data sync:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e235 ">Salesforce Pricing Design Time</td>

            </tr>
          </tbody>
        </table>

See [Sync Pricing Data in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_sync_pricing_data.htm&language=en_US).

## Assign Permission Sets

Explore the recommended permission sets for users and ensure they have the necessary access to perform critical tasks.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note If you don’t see certain permission sets, you may need to enable the features they are associated with first.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108228e301">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e301 ">To assign permission sets:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e301 ">
                  <p>Assign Permission Sets</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">View Setup and Configuration</p>
                </td>

              </tr>
            </tbody>
          </table>

| permission set name | description |
| --- | --- |
| Revenue Cloud for Communications Features | Provides users access to the necessary flow, connect APIs, multisite features, and order creation types. |
| CME Sales Features | Provides users access to the necessary flow and multisite features. |
| Manage Revenue Cloud | Provides users access to create sales transaction types. |
| Manage Flow | Provides users access to create and update flows. |
| Advanced CSV Data Import | Provides users access to advanced CSV file import features. |
| Context Service Admin | Provides users access to create and manage all context service objects and context definitions. |
| Context Service Runtime | Provides read access for context definitions, and read and write access to all context present in the cache. |
| Rule Engine Designer | Permissions include access to run expression sets and lookup tables, access to Business Rules Engine objects, and use of context definition tags as list variables in expression sets. |
| Rules Engine Runtime | Permissions include access to run expression sets and lookup tables, and read access to Business Rules Engine objects. |
| Product Catalog Management Designer | Provides product designers read-write access to Product Catalog Management objects and APIs, and permission to set up Product Discovery and customize the product browsing experience. |
| Product Catalog Management Viewer | Provides read access to Product Catalog Management objects and APIs, and permission to browse products by using Product Discovery. |
| Salesforce Pricing Admin | Provides users access to the Salesforce Pricing Setup page. |
| Salesforce Pricing Manager | Provides users access to create, read, and edit access to all pricing objects and features. |
| Salesforce Pricing Design Time User | Provides users access to create, read, update, and delete access to all design time objects. |
| Product Discovery Admin | Provides users access to the Product Discovery Settings page in Setup. |
| Product Discovery User | Provides users access to use the product browsing experience. |
| Product Configurator | Provides read-write access on Product Configurator objects and APIs. |
| Customize Application | Provides users access to customize the application. |
| CalculatePrices API | Provides Quote and Order Capture Admin, Sales Rep, and Salesforce Operations Rep read-write access to calculate prices for Quotes and Orders using the API, along with access to any related entities. |
| PlaceOrder API | Provides Quote and Order Capture Admin, Sales Rep, Salesforce Operations Rep read-write access to calculate prices for Quotes and Orders using the API, along with access to any related entities. |
| ProductAndPriceConfiguration API | Provides Quote and Order Capture Admin, Sales Rep, Salesforce Operations Rep read-write access to Quotes, Orders, Assets using API. |
| DRO Admin User | Provides users access to the Dynamic Revenue Orchestrator app settings and all of its entities. This permission alone doesn't allow a user to submit an order. |
| Fulfillment Designer | Provides users access to all design time entities and interfaces that you require to configure products, decomposition rules, fulfillment plans, and scenarios. |
| Fulfillment Manager/Operator | Provides users access to all run-time entities and interfaces for managing and fulfilling the order. |
| Submit Transactions and Fulfillment User | Submit orders to Dynamic Revenue Orchestrator and call the invocable submitOrder action. Provides users access to perform order decomposition, plan composition, and plan execution. |
| Submit Transaction User | Submit orders to Dynamic Revenue Orchestrator and call the invocable submitOrder action. This permission set provides users access to submit transaction requests, but doesn’t provide access to any design or fulfillment tasks. |
| Assetize Order | Provides users access to assetize Orders using the API. |
| Promotion Designer | Provides users the required object access to advanced Global Promotions Management capabilities. |
| Promotions Viewer | Provides users access to view the configuration of promotions. |
| Apply Promotions on Sales Transactions | Provides users access to view and apply promotions on quotes and orders, and view applied promotions on quotes, orders, and assets. |
| InitiateAmendment API | Provides users access to amend Assets using the API. |
| InitiateRenewal API | Provides users access to renew Assets using the API. |
| InitiateCancellation API | Provides users access to cancel Assets using the API. |

To assign permission sets, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

## Set Up the Sales Transaction Line Editor on a Quote or Order Record Page

The Sales Transaction Line Editor provides a streamlined, single-grid layout that improves performance at scale. This helps sales reps organize, edit, and review transactions efficiently. Add and customize the line editor to manage how quote or order line items appear in the grid.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108228e682">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e682 ">To set up Sales Transaction Line Editor:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108228e682 ">Manage Revenue Cloud</td>

              </tr>
            </tbody>
          </table>

1. Go to a quote or order record page.
2. From the Setup menu, select **Edit Page**.
    
    The record page opens in the Lightning App Builder.
3. Click the **Tabs** component.
4. Remove the Transaction Line Editor from the tabs, if you’ve implemented it in Spring ‘26 or before.
5. Click **Add Tab** in the Tabs component properties.
6. Customize a tab by clicking it in the properties pane. Select a different standard label, or click **Custom** and enter the tab name.
7. Drag the Sales Transaction Line Editor component to the tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note We recommend that you add the Sales Transaction Line Editor to the default tab on a quote or order record pages. This makes sure that the editor loads along with the page, rather than only when you switch to another tab.
8. Customize the line editor component.
    1. Under Display Columns, click **Select...**.
    2. Select the columns (fields) to show in the line editor.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)
        
        Important Make sure to add the **\[Quote Recipient Group\].Name** and **\[Quote Line Item Recipient\].Name** columns.
    3. If needed, select **Show product quick add** and **Show side panel when users click a record link**.
    4. To show fields on the side panel, move the fields to the **Selected** section, and arrange them in your preferred order.
9. Save your changes and activate the record page.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&language=en_US)
- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US)
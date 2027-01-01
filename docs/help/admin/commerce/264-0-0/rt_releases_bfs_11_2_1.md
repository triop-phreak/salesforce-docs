---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c950056ef26a32264ca3dcfcb0e464120bc172af7db94d20cc5f67ae339361c9
title: July Build Summary (11.2.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_11_2_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_2_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b621533c95d5672c9886f72f21b7a4447973c4172137d146918f97113ca53117
description: Build summary for Modern POS version 11.2.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# July Build Summary (11.2.1)

Build summary for Modern POS version 11.2.1, including what new features and changes it contains.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104234e36">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104234e39">Feature</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e36 ">Clienteling</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e39 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_2_1.htm&amp;release=264.0.0&amp;type=5">Streamline and Track Customer Deletion</a></td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e36 ">Core Platform</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e39 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_2_1.htm&amp;release=264.0.0&amp;type=5">Support
                    Transparent and Flexible Shipping Information for POS Associates and Shoppers</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_2_1.htm&amp;release=264.0.0&amp;type=5">Streamline Region Access for CMS Users</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e36 ">Loyalty</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e39 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_2_1.htm&amp;release=264.0.0&amp;type=5">Boost
                Customer Confidence with Clear Loyalty Reward Information at Checkout</a></td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e36 ">POS Mobile</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e39 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_2_1.htm&amp;release=264.0.0&amp;type=5">Control
                Multi Tender Payment Options</a></td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e36 ">Other</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d104234e39 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_11_2_1.htm&amp;release=264.0.0&amp;type=5">Various</a></td>

          </tr>
        </tbody>
      </table>

## Clienteling

## Streamline and Track Customer Deletion

What it does: You can now delete customer records using either the customer’s ID or email address. You can also track deletion requests with real-time visibility into the status of each request. This updated flexibility helps merchants meet data privacy standards like GDPR and CCPA more efficiently by streamlining the deletion process and improving audit readiness and operational transparency.

![The Delete Customer Data settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_del_cust_data.png)

How to configure in CMS: In CMS, set the new **Delete Customer Data** by setting if deleting customer data. Use the **Customer Data Deletion Tracker** to check the status of your deletion request.

Learn more: [CMS User Management](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.")

## Core Platform

## Support Transparent and Flexible Shipping Information for POS Associates and Shoppers

What it does: Show shipping charges and discounts at the item level in the POS app and on customer receipts. Previously, the POS system showed only the delivery group level shipping fees, which created misalignment on shipping charges between merchants and customers. Retail associates can now process checkout, refunds, and exchanges with more accuracy and shoppers can see item-level breakdowns of shipping fees and discounts. By not using shipping promotions set in the CMS that target whole delivery groups, you can keep revenue accurate and prevent overdiscounting and overrefunding of shipping fees.

![The Checkout Screen in the POS app that shows a shipping discount.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_shipping_discount.png)

How to configure in CMS:

1. Enable and configure the [Delivery Groups SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_groups.htm&language=en_US).
2. Turn off any custom shipping method SPIs.
3. To provide the shipping cost in the Delivery Group SPI, first delete or turn off any No-cost Shipping promotions you’ve configured in CMS.
4. On your Sales print receipt template, add the print receipt tag for item-level shipping discounts: ps\_p\_item\_shipping\_discount\_text.
5. On email receipt templates, add these available etags: {item\_shipping\_charge}, {item\_shipping\_discount}, {item\_shipping\_discount\_text}.

Learn more:

- [No-Cost Shipping Promotion](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_no_cost_shipping.htm&release=264.0.0&type=5 "Create promotions in Point of Sale CMS that automatically apply no-cost shipping to eligible orders at checkout on the Point of Sale (POS) app.")
- [Delivery Groups SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_groups.htm&language=en_US)
- [Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.")

## Streamline Region Access for CMS Users

What it does: Assign access for a CMS user to all regions or only the region, they’re created in. Previously, if you wanted a user to access all regions in your merchant account, you had to manually add them to each region. This new setting reduces setup time, minimizes manual configuration, and verifies region permissions are consistently applied during user creation. It’s especially helpful for global merchants who manage users across multiple regions.

![The Add CMS User window with User Type configured in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_add_cms_user.png)

How to configure in CMS: In CMS, set the new **User Type** setting if adding a new CMS user.

Learn more: [CMS User Management](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.")

## Loyalty

## Boost Customer Confidence with Clear Loyalty Reward Information at Checkout

What it does: Clearly show customers the total reward points available and the monetary value of the points. With this information, customers and store associates can better understand the value of loyalty points and track their loyalty rewards balances. With improved tracking of reward point balances, the POS system can enforce redemption limits accurately and show clear errors.

![The Transaction Rewards marked for a transaction discount in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_loyalty_rewards_pos.png)

How to configure in CMS: No configuration needed as this is the new default behavior.

Learn more: [Point of Sale Loyalty SPIs](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_spis.htm&release=264.0.0&type=5 "Use Point of Sale's SPI to connect your loyalty program to the POS app. Make it easier to find loyalty customers and show rewards.")

## POS Mobile

## Control Multi Tender Payment Options

What it does: You can now easily hide payment options that you don’t want available for a split payment. Before this change, deleting a payment option from the Multi-Tender Display Order deleted the tender option completely. Now you can easily control which of your supported tender options are available to customers using a split payment.

How to configure in CMS:

1. In CMS, go to **Apps | All** and edit a selected app.
2. In your app settings, go to **Modules | POS**.
3. Edit the **Multi Tender Display**.
4. To hide a tender option from the multi tender screen at checkout, select the trash can icon (1) to delete it.![The trash can icon to delete a multi tender payment method in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_multitender_pay.png)

Learn more: [Configure Multiple Tenders for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Reconcile Transactions More Efficiently with Acquirer Reference Data | Acquirer Reference numbers are now available in order to export reports. Easily reconcile transactions, like gift card redemptions, with this new information. Acquirer reference numbers help you reconcile data more effectively for internal audits, enhancing compliance and risk management. | [Purchase Order](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_purchase_order.htm&release=264.0.0&type=5 "Explore a detailed list of Point of Sale purchase order deep links each with a clear description and supported context. Use these links to help users quickly navigate to purchase order creation and history, enhancing their experience and streamlining retail operations.") |
| Capture Discounts, Tariffs, and Punchout SKUs in Salesforce Order Management Integration | Native integration between POS and Salesforce Order Management (SF OMS) now supports sending additional order-level data. This includes discount codes and promotion names applied at checkout, tariff amounts collected as part of the order, and CustomSKU values used in Punchout transactions. | [SF OMS CMS Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_sfoms.htm&release=264.0.0&type=5 "Discover the steps to configure the Salesforce Order Management System (OMS) in CMS. Point of Sale platform has an inbuilt Salesforce OMS connector. The connector is built on the best practices and collaboration with the Salesforce team.") |
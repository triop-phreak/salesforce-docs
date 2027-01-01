---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43363de550da31dafc060797b4f9a1ab4d28d3d90120b5980fbd031ab6f9dc06
title: August Build Summary (10.3.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_10_3_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62ca62fb3ecaba81caa63fc3f0fdac12e59d17a51864a19fe5576c1a614c9e6
description: Build summary for Modern POS version 10.1.1, including what new features and changes it contains
products:
  - Commerce
release: "264"
---
# August Build Summary (10.3.1)

Build summary for Modern POS version 10.1.1, including what new features and changes it contains

  
| Theme | Feature | Benefit |
| --- | --- | --- |
| Core Platform | [Capture Customer Information on Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | You can now capture customer information for both online and offline returns so you never miss a clienteling moment |
| Core Platform | [Verify Starting Till Amounts](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | Set minimum and maximum cash alert limits to prevent incorrect starting till amounts from being entered, creating issues in closing downstream |
| Omni | [Customize Credit Refund Policies](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | Configure refund processors according to the order type (in-store, online, mixed cart, or web order), and the order controller for credit card orders |
| Omni | [Serialized Products at Checkout](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | Support serialized products for all in-store fulfillment types. If a serialized product is added to the cart, users are prompted to enter or scan its serial number. |
| SPI | [Validate SUPCs Promotions via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | New SPI validates Single-Use Promotion Codes (SUPCs) outside the Point of Sale Promotion Engine. Codes are first checked in the Point of Sale system, then in the merchant's external system if not found |
| SPI | [Shipping Method by Delivery Group SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | Assign a single shipping method to all items in a delivery group |
| SPI | [SPI Validation for Employee Discounts Enhancement](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | Assign a promotion based on employee eligibility via SPI |
| Analytics / Reporting | [Quotes Report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | New report allows store teams to track ‌ quotes that have been created and converted for a given period. Store managers can use this report for a snapshot of store-level performance, or to view and compare creation and conversion metrics across their associates. |
| Monitoring and Alerting | [Email Alerts for Order Export Failures](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) | Use this alerting system to know about order failures |
| Other | [Various](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_3_1.htm&release=264.0.0&type=5) |   |

## Core Platform

## Capture Customer Information on Returns

What it does: You can now capture customer information for both online and offline returns so you never miss a clienteling moment

![The Return Customer Info window in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_return_customer_info_layout.png)

How to configure:

1. Create a Customer Information Layout (refer to [this article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_info_sales.htm&release=264.0.0&type=5 "Configure a layout to show customer information such as name, email address, address, and other details to show associates in the Point of Sale (POS) app during a sale.")).
2. In CMS, go to **Store Management > Store Settings > Clienteling** to customize the Customer Information Layout Mappings.
3. Edit the setting, "**Customer Information Capture Configuration (customerInfoConfig)**".
4. Select a layout for the **Transaction Type of Return**. This store setting functions similarly to the app configuration setting "**Customer Info Layout (CustomerInfoLayoutID)**." From app builds 10.3.1 onwards, it's advised to use the **Customer Information Capture Configuration (customerInfoConfig) instead**.
5. Optionally, turn on "**Customer Info Required for Receipt Return**" to mandate customer information for receipted returns. Select a layout for Return to turn on this setting.
6. Optionally, turn on "**Customer Info Required for No Receipt Return (NRR)**" to mandate customer information for nonreceipted returns. Select a layout for Return to turn on this setting.![The Customer Information Layout Mappings Configuration section of Point of Sale CMS with the No Receipt Return setting turned on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_cust_info_sales_nrr.png)

Learn more: [Capturing Customer Information for Returns with Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customer_return_info.htm&release=264.0.0&type=5 "View and manage customer information for returns, both online and offline. Customize a layout so that Point of Sale (POS) app users can see the information during the return process, including customer name and email address.")

## Verifying Starting Till Amounts

What it does: Set minimum and maximum cash alert limits to prevent incorrect starting till amounts from being entered, creating issues in closing downstream.

![The POS app showing the Amount Outside Default Range window for the till. Select Accept or Re-enter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_create_till_after_1031.png)

How to configure:

1. In CMS, go to **Store Management > Store Settings > Store Register**.
2. Under "**Default Till Range for Starting Till Amount (StartingTillRange)**", select the pencil icon to edit this setting.
3. Set the minimum and maximum amounts. This is an optional setting. If no amounts are set, the app won't check against the entered starting cash amount.
4. Set and save your changes.

![The Default Till Range for Starting Cash in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_till_mgmt_starting_amount.png)

Learn more: [Managing Tills in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time.")

## Omni

## Customize Credit Refund Policies

What it does: Configure refund processors according to the order type (in-store, online, mixed cart, or web order), and the order controller for credit card orders.

How to configure:

1. In CMS, go to **Store Management > Return Policy Configuration**.
2. Under "**Refund Processing Policies for Credit Cards**", edit a policy for the order type. In-store, Endless Aisle, and Mixed Cart orders are placed in-store. Endless aisle orders are online orders placed in-store. Web Order refers to ecommerce orders placed outside Salesforce.![The Refund Processing Policies for Credit Cards settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_refund_policies_1.png)
3. On the next screen, select a processor under Refund Processor. For more information on available processor types, refer to Refund System Options.![Salesforce as the Refund Processor in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_refund_policies_2.png)
4. Save your changes.

Learn more: [Configure Point of Sale Refund Processing Policies for Credit Cards](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configuring_refund_processing_policies_for_credit_cards.htm&release=264.0.0&type=5 "Configure your preferred refund processor for credit card orders by order type. You can also support unreferenced refunds in the POS app.")

## Serialized Products at Checkout

What it does: Support serialized products for all in-store fulfillment types. If a serialized product is added to the cart, users are prompted to enter or scan its serial number.

![The Serialized Products display at checkout in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_serialized_prod.png)

How to configure:

1. Configure Product Feed - Serialized products are configured through the [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters.")
2. In the Product Feed, for each serialized product, create a dedicated boolean column indicating whether serialization is required. Products marked **True** require a serial number for in-store checkout. You can label this column as needed, as is later be mapped to the **SerialNumberRequired** field on the Product Field Mappings. A [Sample Feed](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CSV_Sample_ProductFeed.csv) is provided for reference.
3. Upload the feed manually or schedule it.
4. Configure Product Field Mappings—Validate serialized products on the POS app by configuring [Field Mappings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_overview.htm&release=264.0.0&type=5 "The raw columns or attributes inside the feed file are transformed and mapped onto fields that the Point of Sale backend understands.")
5. After successfully uploading the feed, configure Field Mappings in the CMS by going to **Feeds > Field Mappings > Products**.
6. Locate the serialized column under **Source Field** and map it to "**SerialNumberRequired**" under **Target Fields**.
7. Save your changes.

![Field Mappings for serialized products in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_serialized_prod_mapping.png)

Learn more: [Omnichannel: Serialized Products](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_serialized_products.htm&release=264.0.0&type=5 "Configure store associates to record serial numbers for serialized products within the Point of Sale (POS) app.")

## SPI

## Validate Single-Use Promotion Codes (SUPCs) Promotions via SPI

What it does: New SPI validates SUPCs outside the Point of Sale Promotion Engine. Codes are first checked in the Salesforce system, then in the merchant's external system if not found.

How to configure:

1. In CMS, go to **Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**SUPC\_PROMOTION\_CODE\_VALIDATION**."
5. Under **API Endpoint**, provide the external endpoint for validating SUPCs.
6. Under I**ntegration Type**, select "**HTTP\_POST**."
7. Under **JSON Headers**, provide headers to be passed.
8. Configure the rest of the fields as needed.
9. Save your changes.

![The SUPC settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_supc_in_cms.png)

Learn more: [https://help.salesforce.com/s/articleView?id=commerce.rt\_cms\_modules\_single\_use\_promotion\_code.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_single_use_promotion_code.htm&language=en_US)

## Shipping Method by Delivery Group SPI

What it does: Assign a single shipping method to all items in a delivery group

How to configure:

1. In CMS, go to **Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**DELIVERY\_GROUP**."
5. Under **API Endpoint**, provide the external endpoint to get delivery groups.
6. Under **Integration Type**, select "**HTTP\_POST**."
7. Under JSON Headers, provide headers to be passed.
8. Configure the rest of the fields as needed.
9. Save your changes.

![The Delivery Group connector in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_shipping_spi_1.png)![The Shipping Options window in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_shipping_spi_2.png)

Learn more: [https://help.salesforce.com/s/articleView?id=commerce.rt\_cms\_modules\_omnichannel\_delivery\_groups.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_groups.htm&language=en_US)

## SPI Validation for Employee Discounts Enhancement

What it does: Employee Discount Validation SPI now includes support for promotionID.

How to configure:

1. In CMS, go to **Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**VERIFY\_EMPLOYEE - Verify Employee**"
5. Under **API Endpoint**, provide the external endpoint to get delivery groups.
6. Under **Integration Type**, select "**HTTP\_POST**."
7. Under JSON Headers, enter "`{"contentType": "application/json"}`".
8. Save your changes.

Learn more: [Configure Employee Discounts in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_emp_discount_configure.htm&release=264.0.0&type=5 "POS lets employees enter their information to receive purchase discounts. To apply discounts, create a Customer rule that checks for an employee when you create a promotion. You can also configure employee validation using an SPI to validate employee information before applying promotions.")

## Analytics/Reporting

## Quotes Report

What it does: New report allows store teams to track ‌quotes that have been created and converted for a given period. Store managers can use this report for a snapshot of store-level performance, or to view and compare creation and conversion metrics across their associates.

![The Quotes Report in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_quotes_report.png)

Learn more: [Access Quotes Report in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_quotes_report.htm&release=264.0.0&type=5 "Track created and converted quotes to gain a snapshot of store performance or compare associate metrics.")

## Monitoring and Alerting

## Email Alerts for Order Export Failures

Point of Sale's Monitoring Policy alerts merchants about important events and problems related to feed uploads, failed orders, and more. By setting up a monitoring policy, users can specify email addresses to receive alerts for subscription or application-based events.

Learn more: [Policy Management & User Subscription Setting](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_policy_management_settings.htm&release=264.0.0&type=5 "Create monitoring policies in Point of Sale CMS to designate email addresses for receiving alerts about subscription or application-based events.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Adyen PBL updates for EU regulation changes | New mandatory fields required by the EU in the Pay by Link authentication request. | [Adyen 2024 Pay by Link (PBL) Updates in Point of Sale for EU Merchants](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_adyen_pbl_eu_update.htm&release=264.0.0&type=5 "For EU merchants using Pay By Link (PBL), Adyen has added three fields: Browser IP Address, Cardholder Name, and Cardholder Email Address or Cardholder Phone Number. Adyen automatically handles the Browser IP Address, but the other two require configuration in both the CMS and your Adyen account portal.") |
| Vertex Tax Integration | Point of Sale is now integrated with Vertex for Taxes | [Integrate Vertex](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex.htm&release=264.0.0&type=5 "Integrate Point of Sale with the Vertex tax engine to facilitate tax calculations during sale transactions. Confirm that the Vertex engine handles all necessary tax computations.") |
| Support refund tender status as REFUND\_APPROVED in refund/failed API call | If there's a refund due to a failed API call, we pass that order as REFUND\_APPROVED to prevent duplicate refunds from happening | [View Failed Orders Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_failed_orders_report.htm&release=264.0.0&type=5 "View reports of orders that didn’t process in Point of Sale CMS so that users can verify the payments for those orders.") |
| Scanning & Parsing Barcodes on POS App | This feature allows the use of scanned barcodes (including QR codes if supported by the scanner) to input ‌customer search data (for example customer ID or Loyalty ID) using the iPad camera or an external scanner. | [Set Up Scanning and Parsing Barcodes on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_barcode_scan.htm&release=264.0.0&type=5 "Point of Sale's barcode scanning feature on the POS app lets you quickly input customer data, such as customer IDs, using the iPad camera or an external scanner. By creating a parsing rule in CMS, you can extract and display only the necessary information, streamlining the checkout process and enhancing customer service.") |
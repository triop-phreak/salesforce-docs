---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f20c2d0e5e554aca13084fdbccc0e905a06f2aaacf9ac21fd06dc6c513ec8ba2
title: May Build Summary (10.0.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_10_0_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_0_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04af759bcf5d239310dd2ecf557bcb7f0d8605717501383449d033882ce34fcb
description: Build summary for Modern POS version 10.0.1, including what new features and changes it contains
products:
  - Commerce
release: "264"
---
# May Build Summary (10.0.1)

Build summary for Modern POS version 10.0.1, including what new features and changes it contains

## Overview of all Features

  
| Theme | Feature | Benefit |
| --- | --- | --- |
| Core POS | [Price Levels Page in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_0_1.htm&release=264.0.0&type=5) | New page in CMS that allows you to see all levels of pricing by Product ID |
| Core POS | [Punchout: using External Service from POS](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_0_1.htm&release=264.0.0&type=5) | Ability to use an external service from the POS in the event you want to pass customer information or products into the POS. Reach out to your Customer Success Manager (CSM) for more details if this is something you're interested in. |
| Core POS | [Copy Special Order Product in Cart](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_0_1.htm&release=264.0.0&type=5) | Enables you to seamlessly create multiple special product orders for custom products with similar attributes instead of having to start from scratch for each one. |
| SPI | [Delivery Date Picker SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_0_1.htm&release=264.0.0&type=5) | New SPI that allows you to provide delivery dates for products by line in cart |
| Payments | [Verifone Remote and In-Store Pay by Link](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_0_1.htm&release=264.0.0&type=5) | Remote and In-Store Pay by Link now available through Verifone, allowing you to transact with the customer seamlessly and meet them where they are. |
| Deprecation | Native Point of Sale Tax Engine | As of 2025, support for the Native Tax Engine has been discontinued. Originally designed as a back-up tax solution and not a primary tax engine, the Native Tax Engine is no longer supported with technical updates or maintenance for any new or existing customers. To ensure uninterrupted business operations, all customers still using the Native Tax Engine must migrate to an alternative solution immediately. |
| Other Feature Enhancements | [Various](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_0_1.htm&release=264.0.0&type=5) | Various |

## Core POS

## Price Levels Page in CMS

What it does: New page in CMS that allows you to see all levels of pricing by Product ID.

How to access: [CMS Link](https://labs.predictspring.com/user/login)

![The Price Levels Page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_price_levels.png)

You can view detailed pricing for each product by selecting **Price Details**. This opens a new window displaying both the product information and the available prices at the product and store levels.

![The Price Details page in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_price_details.png)

Learn More: [Price Lookup Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_prince_lookup_report.htm&release=264.0.0&type=5 "View a consolidated list of products in Point of Sale to determine prices at store and product levels.")

## PunchOut: Use External Service from POS

What it does: provides the ability to use an external service to pass things like customer information or products into a POS.

The flow works as follows: If a command starts on the **PunchOut** web page, it sends data back to the POS app. For example, this can involve logging in as a customer or adding products to the cart. The POS app recognizes the data via the payload sent if the command starts. Other actions, such as navigating to the cart within the POS app, can also be managed this way.

Reach out to your CSM for more details if this is something you're interested in.

Learn More: [Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience.")

## Copy Special Order Product in Cart

What it does: easily make many special product orders for custom products with similar features instead of having to start from scratch for each one.

Learn More: [Copying Special Forms on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_form_copy.htm&release=264.0.0&type=5 "Add a copy button to your custom order layout in the POS app to quickly duplicate forms. Tapping the button creates a new form with all original input values, which can be edited and is automatically added to the cart. This feature streamlines order management for store associates, especially for similar items.")

## SPI

## Delivery Date Picker

What it does: With Salesforce's SPI, merchants can integrate to support retrieving delivery or pickup dates on the POS app. The POS app calls the SPI, asking for a list of available dates. It also includes details like cart products, how they are shipped, shipping addresses (if turned on), and addresses for each item that needs to be shipped. The response provides an array of dates or an error message to be shown in the POS. Delivery and pick-up dates can be set at the order level or for individual items in the cart.

![The Delivery Date selector in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_delivery_date_spi.png)

How to configure SPI: [CMS Link](https://labs.predictspring.com/user/login)

1. In CMS, go to **Integrations > Custom Connectors**.
2. Create an integration by selecting **Create**.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**DATE\_PICKER**".
5. Under **API Endpoint**, enter the URL endpoint.
6. Under **Integration Type**, select "**HTTP\_POST**".
7. Under **JSON Headers**, enter headers to be passed.
8. Save your changes.

Learn More: [Retrieving Delivery & Pickup Dates via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_retrieving_delivery_spi.htm&language=en_US)

## Payments

## Verifone Remote and In-Store Pay by Link

What it does: Verifone now offers Remote and In-Store Pay by Link. Work with customers from anywhere and meet them where they are.

How to configure: [CMS Link](https://labs.predictspring.com/user/login)

1. In CMS, go to **Integrations > Payment Gateways**.
2. Edit the VerifonePSDK Payment Gateway.
3. Go to **Pay By Link Configuration** and configure the fields:
    - **Organization ID**: Enter the merchant organization ID, which is unique for each store. This value can be found in your Verifone portal by going to "**Administration > Organization Company and Sites**". Select the company or organization's site from a table list and copy the "Organization ID".
    - **Pay By Link Base URL**: Enter the base URL used to construct the Pay by Link URL for making Verifone API requests. Details can be found at this [link](https://verifone.cloud/docs/online-payments/getting-started).
    - **Pay By Link Expiration in Hour**: Enter the expiration time for created checkout links. The minimum is one hour and the maximum is 1680 hours.
    - **Token Scope ID**: Enter the token scope ID to be used to tokenize card details. This value can be found in your Verifone portal by going to "**Administration > Organization Company and Sites**". Select the company or organization's site from a table list and copy the "Token Scope". Note, this value can only be found if an admin user is logged in.
    - **Credit Card Payment Contract ID**: Enter the credit card payment contract ID to be sent in API request for card configuration. This value can be found in your Verifone portal by going to "**Administration > Payment Provider Contracts**". Edit a contract and go to "**Payment Provider Contract ID value**".
    - **Gift Card Payment Contract ID**: Enter the gift card payment contract ID to be sent in API request for card configuration. This value can be found in your Verifone portal by going to "**Administration > Payment Provider Contracts**". Edit a contract and go to "**Payment Provider Contract ID value**".
    - **3-D Secure Contract ID**: Enter the 3-D Secure Contract ID, which is needed to secure payments in European countries where it is mandated. This field is optional for all other regions. This value can be found in your Verifone portal by going to "**Administration > 3DS Contracts**". Select the company or organization's site from a table list and copy the "3-D Secure Contract ID".
    - **Google Pay**: If enabled, Google Pay can be used ‌for PBL.
    - **Apple Pay**: If enabled, Apple Pay can be used ‌for PBL.
4. Go to Connectivity and Authentication and configure the fields:
    - **User ID**: Enter user ID to be used in API request for authentication. This user ID is the admin of the merchant site organization for which pay-by links are created. This value can be found in your Verifone portal, select **API Keys** under **Profile**, and select ‌the first four letters of the API Key from the list. Copy the User ID.
    - **API Key**: Used in API request for authentication and created from the user ID in Verifone portal. This value can be found if creating a new API key. Copy and save the key as closing the dialogue after creating the key doesn't fully show the key again.

![The Pay by Link settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_verifone_pbl.png)

Learn More: [Pay by Link (PBL) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_retrieving_delivery_spi.htm&language=en_US)

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Tipping on Returns | If you accept tips, we now show the tip information on the return screen. This makes it easier to see and track the amount of tips that are returned on an order. | [Support Tipping on Adyen Terminals](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tipping_adyen_terminals.htm&release=264.0.0&type=5 "Allow customers to provide tips during checkout using Adyen terminals in the Retail Cloud Point of Sale (POS) app, which enhances the payment experience.") |
| France Fiscalization 2024 Certification | Completed our annual fiscalization certification for France | [Fiscalization](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_france.htm&release=264.0.0&type=5 "Confirm that your Point of Sale (POS) or cash register system in CMS meets criteria like inalterability, security, data retention, and archival.") |
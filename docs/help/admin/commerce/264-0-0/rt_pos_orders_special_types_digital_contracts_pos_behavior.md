---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c189f35bf8840c4c97d93437612ed7cedc5de7e60020c93114e82d84bf82c45
title: Point of Sale Digital Contracts for Products Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_digital_contracts_pos_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_digital_contracts_pos_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc6fcf71433104ac94e99153fa5072d212691129150ccb82da0dc6cc4973008d
description: When a cart contains a product that requires a contract, the POS app lists the required contracts, the customer signs each one on the device, and the app saves and delivers a signed PDF before checkout. Sign all required contracts before payment.
products:
  - Commerce
release: "264"
---
# Point of Sale Digital Contracts for Products Behavior

When a cart contains a product that requires a contract, the POS app lists the required contracts, the customer signs each one on the device, and the app saves and delivers a signed PDF before checkout. Sign all required contracts before payment.

## Customer Log-In Requirement

When you click checkout with products that require contracts, the app prompts for customer log-in. If you attempt guest checkout, the app displays a message indicating that a logged-in customer is required and prompts you to select a customer. After you select and log in a customer, the app automatically displays the contract signing screen.

![The POS app prompting for customer log-in](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_digitalcontracts_sign.png)

## Contract Signing Flow

The app lists all required contracts for the products in the cart. Click **Sign** to open a contract, review it, and click **Signature**. Sign on the device with your finger or stylus, then click **Submit**. Click **Save** to save the signature, or click **Cancel** to discard it.

![The contract signing screen showing required contracts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_digitalcontracts_sign_products.png)

After saving, the app confirms the contract is saved and displays an AirPrint preview. Click **Done** to return to the contract list.

![The signed contract with AirPrint preview options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_digitalcontracts_print.png)

For multiple contracts, click **Sign Next** to advance directly to the next contract without returning to the list. After all contracts are signed, the **Continue to Checkout** button appears. Click it to proceed with payment.

## Contract Storage and Delivery

After signing, the app automatically generates a signed PDF, saves it to the order, and uploads it to your configured FTP or SFTP server.

## Reprinting Contracts

From the contract list, click **Reprint** to print a signed contract. If the PDF isn't available locally, the app indicates reprinting is unavailable.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b82fb30d02e880322faa490b26e3d998e7a1f14b1280967cf4796fa8f93fbc6
title: Limit Storefront Order Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_limit_storefront_order_access_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_limit_storefront_order_access_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59c573f26da412c77d09ee680d875f0acea54a456bdf342eb520c2f5a479f66d
description: Unauthorized access to B2C Commerce storefront orders happens when someone accesses an order through a storefront session by using a different customer ID than the one that created it. This mismatch exposes the order's details to unauthorized users.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Limit Storefront Order Access

Unauthorized access to B2C Commerce storefront orders happens when someone accesses an order through a storefront session by using a different customer ID than the one that created it. This mismatch exposes the order's details to unauthorized users.

## Limit Storefront Order Access Settings

In B2C Commerce, you can set Limit Storefront Order Access to one of these options.

- **Yes**: The most secure option. It can block controllers that need storefront order access. To continue granting access to those controllers, select **Allow List**.
- **Allow List**: Blocks storefront controllers and hooks that aren't on the allowlist. Salesforce recommends this option.
- **Allow List (log only)**: Records violations without blocking access. Use this option to collect violations before you enforce the allowlist. Switch a production instance to this option without affecting your business.
- **No**: Doesn't limit storefront order access. To protect your shoppers' privacy, Salesforce recommends securing storefront order access. The **No** option is deprecated.

## Use the Allowlist to Limit Storefront Order Access

To prevent unauthorized access to orders in your B2C Commerce storefront, set **Limit Storefront Order Access** to **Allow List**. Then enter the storefront controllers and hooks that need access to storefront orders in the [allowlist](https://help.salesforce.com/s/articleView?id=cc.b2c_set_order_allowlist.htm&release=264.0.0&type=5 "To improve the security and manageability of order access within your B2C Commerce storefront, Salesforce recommends turning on the Allow List option in the Limit Storefront Order Access setting. This feature is useful if you haven’t yet implemented any restrictions on Storefront Order Access. After you turn on this feature, specify which controllers are permitted to access order information and execute order-related functions.") that appears.

Business Manager alerts identify storefront controllers and hooks that can access storefront orders but aren't on the allowlist. Users with access to the Order Preferences module see the alerts and can review whether any of the controllers and hooks are required. Copy and paste controllers and hooks that need access from the alert into the allowlist.

Salesforce allows secure sources. Salesforce recommends that you remove any other sources of storefront order access from the server to avoid unauthorized execution. To keep access to orders secure, maintain a concise allowlist of storefront controllers and implement security checks in the custom code. For example, verification for a guest order lookup can include this information to validate the access request:

- Order number
- Email address
- Shipping information

## Order Access That B2C Commerce Checks

B2C Commerce checks the allowlist when storefront code fetches an order, for example with `searchOrders` or `getOrder`. It doesn't check getting or setting a property of an order. The allowlist applies only to attempts to retrieve an order in the storefront. Order access in custom jobs, in Business Manager, and in agent use cases isn't restricted, so don't add those to the allowlist. The allowlist supports controllers and hooks. It doesn't support pipelines, and B2C Commerce doesn't block them.

#### See Also

- [Set the Order Allowlist](https://help.salesforce.com/s/articleView?id=cc.b2c_set_order_allowlist.htm&release=264.0.0&type=5 "To improve the security and manageability of order access within your B2C Commerce storefront, Salesforce recommends turning on the Allow List option in the Limit Storefront Order Access setting. This feature is useful if you haven’t yet implemented any restrictions on Storefront Order Access. After you turn on this feature, specify which controllers are permitted to access order information and execute order-related functions.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e64663f4027aaffdb3ea783902c78ad7349d05ba3c3fae04742ffc97b05cd36
title: Manage and Track Usage-Based Products in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_usage_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_usage_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2ce404a5914b4bf880f6140eab75535668072d9f03fd9384d9b6932d6adc7f8
description: With a consumption-based product, a customer pays based on usage rather than a fixed subscription or upfront fee. Usage Management provides a comprehensive solution to define, rate, sell, track, and bill consumption-based products.
products:
  - Revenue Cloud
release: "264"
---
# Manage and Track Usage-Based Products in Revenue Cloud

With a consumption-based product, a customer pays based on usage rather than a fixed subscription or upfront fee. Usage Management provides a comprehensive solution to define, rate, sell, track, and bill consumption-based products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

Usage Management handles the entire lifecycle of a consumption-based product, from setup to final billing.

Usage Modeling

Set up consumable products and services, units of measure, usage resources, product usage grants, and policies that manage rollovers and renewals of grants or entitlements.

Rate Management

Calculate and manage rates for consumption-based products. Define rate cards, rate card entries for rate adjustments, and rating procedures and rating discovery procedures to calculate and retrieve net unit rate for a usage resource.

Usage Selling

Sell consumption-based products with upfront visibility of rating details. Usage product quotes, orders, and activation are part of Transaction Management. The usage selling process includes creating a quote, adding a usage product to that quote, managing rates and grants of the associated resources, and then creating an order. When an order is activated, Usage Management creates an asset for the individual product, and all object records are linked to the asset.

Consumption Management

Track consumption data, drawdown grants, and generate invoice-ready summaries for billing and analysis.

Wallet Management

Manage wallets for every purchased usage resource tied to an account. Wallet Management provides a consolidated view that lists and tracks resources by account.

- **[Begin Using Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_discover_and_explore.htm&release=264.0.0&type=5)**  
    Turn on Usage Management to efficiently set up, track and manage consumption-based products. Customize the experience of using Usage Management for all users using permission sets to give them precise access to what they need.
- **[Set Up Usage Management in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_setup.htm&release=264.0.0&type=5)**  
    Usage Management provides the essential components for tracking and managing the consumption of your usage-based products. To implement this framework effectively, first set up usage management objects, such as usage resources, product usage grants, and their units of measure. This setup represents the foundational layer of your configuration and is a prerequisite for creating usage management policies. The policies ensure that consumption data can be accurately aggregated, grant policies can be correctly applied, and overall usage can be managed with efficiency.
- **[Manage Consumption for Usage-Based Products](https://help.salesforce.com/s/articleView?id=ind.um_consumption_management.htm&release=264.0.0&type=5)**  
    Track and manage consumption data, rate consumption accurately, and generate invoice-ready summaries for billing. Consumption management provides standard flows that you can schedule to run. You can also create usage and ratable summaries as needed. The ad hoc summary generation helps account executives generate reports to forecast consumption of a resource or resolve customer disputes.
- **[Billing Schedules and Invoices for Usage-Based Products](https://help.salesforce.com/s/articleView?id=ind.um_billing_schedules_for_usage_products.htm&release=264.0.0&type=5)**  
    For usage-based products, Billing considers late usage and extra orders.
- **[Usage Management Limits](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_limits.htm&release=264.0.0&type=5)**  
    Before you plan and set up usage management, sell consumption-based products, or process their consumption, review the supported limits and features.

#### See Also

- [Set Up Usage Management in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_setup.htm&release=264.0.0&type=5 "Usage Management provides the essential components for tracking and managing the consumption of your usage-based products. To implement this framework effectively, first set up usage management objects, such as usage resources, product usage grants, and their units of measure. This setup represents the foundational layer of your configuration and is a prerequisite for creating usage management policies. The policies ensure that consumption data can be accurately aggregated, grant policies can be correctly applied, and overall usage can be managed with efficiency.")
- [Rate Management](https://help.salesforce.com/s/articleView?id=ind.rm_rate_management.htm&type=5&language=en_US)
- [Usage Selling](https://help.salesforce.com/s/articleView?id=ind.qocal_usage_selling.htm&type=5&language=en_US)
- [Consumption Management](https://help.salesforce.com/s/articleView?id=ind.um_consumption_management.htm&type=5&language=en_US)
- [Unified Usage Dashboard](https://help.salesforce.com/s/articleView?id=ind.um_wallet_management.htm&type=5&language=en_US)
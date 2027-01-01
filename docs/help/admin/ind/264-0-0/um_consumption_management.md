---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ee3e83bf3db2e7709c6901e4adc7bbb667078fdb64301d2e943c73df0d43e96
title: Manage Consumption for Usage-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_consumption_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_consumption_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79d55ed9bc6ec47054e5656e400585a6ac0d3ad9bfb6425bef474b71a47e8065
description: Track and manage consumption data, rate consumption accurately, and generate invoice-ready summaries for billing. Consumption management provides standard flows that you can schedule to run. You can also create usage and ratable summaries as needed. The ad hoc summary generation helps account executives generate reports to forecast consumption of a resource or resolve customer disputes.
products:
  - Revenue Cloud
release: "264"
---
# Manage Consumption for Usage-Based Products

Track and manage consumption data, rate consumption accurately, and generate invoice-ready summaries for billing. Consumption management provides standard flows that you can schedule to run. You can also create usage and ratable summaries as needed. The ad hoc summary generation helps account executives generate reports to forecast consumption of a resource or resolve customer disputes.

- **[Consumption Management Records](https://help.salesforce.com/s/articleView?id=ind.um_key_objects_in_consumption_management.htm&release=264.0.0&type=5)**  
    Usage Management creates certain object records that the Consumption Management process uses to track and manage the grant consumption. You can use these records to view and understand how the process manages the provided grants.
- **[Buckets and Drawdowns](https://help.salesforce.com/s/articleView?id=ind.um_buckets_and_drawdowns.htm&release=264.0.0&type=5)**  
    A bucket acts as a digital wallet that holds a customer's available grants or entitlements. Consumption Management creates usage entitlement buckets after the product is sold and assetized. When usage summaries are created, Consumption Management performs a drawdown to deduct the consumed units from these buckets. If the usage exceeds the available bucket balance, the remaining quantity is accounted as overage.
- **[Consumption Management Lifecycle](https://help.salesforce.com/s/articleView?id=ind.um_cnsption_mngmnt_lifecycle.htm&release=264.0.0&type=5)**  
    Consumption management lifecycle is the structured process that tracks, monitors, and processes consumption data for consumption-based products and services. The process also manages grants and entitlements that help your users understand how the drawdowns take place for each usage resource and identify the overages.
- **[Manage Consumption-Related Summaries](https://help.salesforce.com/s/articleView?id=ind.um_manage_consumption_related_summaries.htm&release=264.0.0&type=5)**  
    While the consumption management process automatically generates and updates consumption-related summaries, you can also generate them manually. Generate and view ad hoc summaries to support customer investigations or audits.
- **[Unified Usage Dashboard](https://help.salesforce.com/s/articleView?id=ind.um_wallet_management.htm&release=264.0.0&type=5)**  
    A single, consolidated source of truth for post-sale usage management. Track consumption, negotiated rates, and grant balances, and ensure data integrity across your records. Depending on how your products are structured, you can access this unified experience from either an accounts or an asset record page.
- **[Consumption Management Considerations](https://help.salesforce.com/s/articleView?id=ind.um_consumption_mgmnt_impl_considerations.htm&release=264.0.0&type=5)**  
    Here are the key things to consider when you use Consumption Management for your organization.
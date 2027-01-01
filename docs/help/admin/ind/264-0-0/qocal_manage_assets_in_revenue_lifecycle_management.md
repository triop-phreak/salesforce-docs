---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c44a7a5ae138ee2edd9340468bfc2a3e5fcb5b8642757531a6a0543409caf84
title: Amending, Renewing, and Canceling Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_manage_assets_in_revenue_lifecycle_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_manage_assets_in_revenue_lifecycle_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a1796acfa6a2617eeadabcd51ebed73048c8918ce94fb346821ded62a548fe9
description: Use Revenue Cloud to manage the products or assets that your customers purchase. With this feature, your sales reps can amend, renew, or cancel assets to meet the needs of your customers.
products:
  - Revenue Cloud
release: "264"
---
# Amending, Renewing, and Canceling Assets

Use Revenue Cloud to manage the products or assets that your customers purchase. With this feature, your sales reps can amend, renew, or cancel assets to meet the needs of your customers.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Amend, Renew, and Cancel operations work only with assets that were created through the standard Revenue Cloud lifecycle (order activation). Assets that were migrated from another system or manually created may not have the required data relationships for these operations. If you need to amend, renew, or cancel a migrated or manually created asset, create a new order through Revenue Cloud to establish the correct asset record.

- **[General Procedures](https://help.salesforce.com/s/articleView?id=ind.qocal_general_procedures.htm&release=264.0.0&type=5)**  
    Manage products and optimize revenue across your organization by using the asset lifecycle amendment, renewal, and cancellation actions. Use the Managed Asset viewer on your Account or Contract page to initiate these lifecycle changes.
- **[Advanced Amendment and Renewal Features](https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_amendment_and_renewal_features.htm&release=264.0.0&type=5)**  
    Revenue Cloud provides flexible asset management by helping sales reps to apply negotiated contract pricing to amendments and renewals. You can use specialized features to adjust subscription start and end dates for termed assets, perform field or price-only updates without changing configurations, and use the Rollback tool to reverse the most recent future-dated transactions. These capabilities ensure data integrity and accommodate evolving customer needs throughout the asset lifecycle.
- **[Specialized Transaction Types](https://help.salesforce.com/s/articleView?id=ind.qocal_specialized_transaction_types.htm&release=264.0.0&type=5)**  
    Streamline sales operations by transferring asset quantities between accounts or swapping products while maintaining accurate audit trails and relationship labels. Use lot-based renewals to honor original purchase prices across multiple transactions and apply price uplifts to individual lots. You can also renew expired assets and subscriptions by choosing new start and end dates, providing flexibility for late renewals and trial extensions.
- **[Specialized Asset Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_specialized_asset_considerations.htm&release=264.0.0&type=5)**  
    Revenue Cloud allows you to modify assets with scheduled future transactions, such as upsells, renewals, or swaps, by using specific amendment types. Sales reps can meet precise contract requirements and manage global subscriptions by using exact time zone precision to establish accurate asset state periods. Additionally, users can negotiate and track changes to catalog or negotiated rates and grants through an asset-level audit trail during amendments and renewals
- **[Honor Precise Time Zones in Asset Lifecycle Start and End Dates](https://help.salesforce.com/s/articleView?id=ind.qocal_asset_lifecycle_date_time_precision.htm&release=264.0.0&type=5)**  
    Specify exact time zone precision for asset lifecycle start and end dates to meet detailed contract requirements and manage complex global subscriptions. Time resolution makes sure that asset state periods (ASPs) and subsequent amend, renew, cancel, transfer, and swap operations start and end exactly as specified, providing parity for noncontiguous changes.
- **[Update Assets to Reflect Changes by Using Flows](https://help.salesforce.com/s/articleView?id=ind.qocal_assetize_assets.htm&release=264.0.0&type=5)**  
    Update your assets after completing amendment, renewal, or cancellation changes to your quotes or orders. This process ensures that your assets accurately reflect modifications made to the asset lifecycle.
- **[Amendment, Renewal, and Cancellation Scenarios](https://help.salesforce.com/s/articleView?id=ind.qocal_amendment_renewal_cancellation_scenarios.htm&release=264.0.0&type=5)**  
    Explore complete amendment, renewal, and cancellation examples from the initial asset state through order decomposition, fulfillment, and billing.
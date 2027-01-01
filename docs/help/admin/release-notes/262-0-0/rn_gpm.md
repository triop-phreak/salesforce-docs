---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59a4686842efee4ee7ac26497d4e97c81410a857b5b1b1e63d36762ba8f550a3
title: Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_gpm.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4fc67b768c11d08c45c38d6c1e3fc5ce708341e231b311dfe8f8bde5811c147
description: Manage and organize promotions budgets and reconcile them with actual spend. Use the new limits framework to easily handle high-concurrency periods. Optimize your promotion strategy by mandating customer enrollment. Automate pricing procedure creation for promotion evaluation by using Salesforce Go.
products:
  - Cross Cloud
release: "262"
---
# Global Promotions Management

Manage and organize promotions budgets and reconcile them with actual spend. Use the new limits framework to easily handle high-concurrency periods. Optimize your promotion strategy by mandating customer enrollment. Automate pricing procedure creation for promotion evaluation by using Salesforce Go.

- **[Manage and Organize Promotion Budgets](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_manage_and_organize_promotion_budgets.htm&release=262.0.0&type=5)**  
    Define campaign and promotion budgets, then reconcile allocated funds against actual spend. Create a budget hierarchy based on your business requirements. For example, nest promotion-specific budgets under a parent campaign-level budget. Use the Salesforce Platform capabilities to reconcile the allocated budgets with actual spend and to control liability.
- **[Manage Promotion Liability Efficiently by Using Enhanced Promotion Limits](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_limits_framework.htm&release=262.0.0&type=5)**  
    Control your promotion liability and confidently run high-volume events, such as flash sales, using the new limit framework. Empower marketing managers to restrict the total number of vouchers issued and points credited per promotion. During promotion execution, the framework checks usage in real time for every issued voucher and credited point to make sure that limits are strictly enforced.
- **[Enroll Customers in Specific Promotions](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_enrollment.htm&release=262.0.0&type=5)**  
    Increase engagement by requiring customer enrollment for pricing promotions. Marketing managers then use the enrollment data to trigger targeted follow-up communications and effectively forecast reward inventory requirements. Leverage the Promotion Enrollment API to integrate enrollment capabilities. Previously, enrollment was required only for loyalty promotions.
- **[Simplify Product Catalog Maintenance by Bypassing Unsynced Items](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_unsynced_products.htm&release=262.0.0&type=5)**  
    Keep your storefront running smoothly even when your external inventory and Salesforce product catalog aren't in sync. The Eligible Promotions and the Promotion Evaluation and Execution APIs no longer reject items that aren’t yet synced to the Salesforce catalog. Instead, the APIs ignore the unsynced products in a cart and apply line-level and cross-line level promotions only to the synced items.
- **[Automate Pricing Procedure Creation for Promotion Evaluation](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_salesforce_go.htm&release=262.0.0&type=5)**  
    Save time and reduce manual configuration errors by using Salesforce Go to automatically create the pricing procedure required for promotion evaluation and execution.
- **[New and Changed Objects in Global Promotions Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_new_and_changed_objects.htm&release=262.0.0&type=5)**  
    Do more with the new and updated Global Promotion Management objects
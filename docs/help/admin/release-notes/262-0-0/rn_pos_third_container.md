---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef855caf3bbc3dabb18444ebcff3f11a9e9f65e6c978827395f6f21c9c22e979
title: Salesforce Point of Sale Version 12.2.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_third_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_third_container.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd95752583adc4ee8c1a632ca4172cd34b33e8196feb7d92f88f4f42ea77d29c
description: The 12.2.1 release occurs between June 25 and July 2, 2026.
products:
  - Cross Cloud
release: "262"
---
# Salesforce Point of Sale Version 12.2.1

The 12.2.1 release occurs between June 25 and July 2, 2026.

The release is available to test June 26, 2026. ABM date: July 2, 2026. Hyperforce Production date: July 2, 2026.

Your testing team may find the available version 12.2.1 (27802) available to test in their TestFlight application.

- **[Strengthen Inventory Accuracy and Compliance with Manager Approval for Receiving Discrepancies](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_manager_approval_receiving_discrepancies.htm&release=262.0.0&type=5)**  
    Improve inventory accuracy and accountability by requiring manager authentication and approval for all Advanced Shipping Notice (ASN) receiving discrepancies. Managers can review, approve, or audit quantity variances before finalization, with all actions logged in an event file for complete traceability. This controlled workflow reduces receiving errors, enhances loss prevention visibility, and strengthens compliance controls.
- **[Reward Loyal Shoppers with Dynamic Member Pricing](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_dynamic_member_pricing.htm&release=262.0.0&type=5)**  
    Offer exclusive, better pricing to signed-up members compared to regular customers automatically. By setting up a Fixed Price promotion that references member pricing stored in your product data, the system dynamically applies member-specific prices at checkout. This automation ensures identified members receive the correct price while you manage all pricing details within your product fields.
- **[Simplify Discount Management with Associate-Controlled Promotion Overrides](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_associate_promotion_overrides.htm&release=262.0.0&type=5)**  
    Enable associates to select whether transaction-level discounts override or stack with promotions, eliminating complex per-promotion configurations. Associates can apply manual discounts that supersede all active promotions with a simple selection, streamlining workflows for returns, price matching, and special circumstances.
- **[Scale Multibrand Receipt Management with Expanded Store-Level Custom Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_multibrand_receipt_custom_fields.htm&release=262.0.0&type=5)**  
    Expand store customization capabilities with more custom fields (CustomString2 through CustomString11) and corresponding print tags available for configuring stores, enabling dynamic receipt content by brand, region, and print method. You can manage multiple brands with distinct receipt requirements within a single CMS instance, reducing operational complexity and improving efficiency.
- **[Secure Your Franchise Data with Enforced Reporting Visibility](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_enforced_reporting_visibility.htm&release=262.0.0&type=5)**  
    Store-level restrictions on reports ensures that franchise users see only their own data. Successful orders, customer signups, audit logs, and reconciliation reports now display only data from a user's specific franchise ID. These changes prevent unauthorized access to cross-franchise data while hiding irrelevant reports to simplify the user experience.
- **[Improve Sales Floor Efficiency with Real-Time Promotional Price Checks](https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_realtime_promotional_price_checks.htm&release=262.0.0&type=5)**  
    You no longer need to add items to the cart just to see promotional pricing. Use the Price Check button directly on the Product Detail Page (PDP) to instantly view the final discounted price for any variant. This streamlined workflow saves time, keeps voided cart data clean, and helps your team provide faster, more confident customer service.
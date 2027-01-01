---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88b43b1b9546aaf6498780dc7829fce3a4c2b52f34bfeda278fc33074e9abe09
title: Industries Configure, Price, Quote (CPQ)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_industries_configure_price_quote_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_industries_configure_price_quote_cpq.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a93f457eede9732b2203428d5d8f7b89d30bfc8e8472da52e799daabd43d7e8
description: Industries CPQ delivers unified order management and streamlines complex fulfillment by integrating with the Dynamic Revenue Orchestrator (DRO) for attribute-based decomposition. Boost cart performance for large bundles with level-based loading and enhanced caching. Gain control over the Industries CPQ Cart with custom record types, pricing precision, and customizable fields. Ensure transactional accuracy by preserving original contract pricing, and correctly retaining asset status during attribute updates.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Industries Configure, Price, Quote (CPQ)

Industries CPQ delivers unified order management and streamlines complex fulfillment by integrating with the Dynamic Revenue Orchestrator (DRO) for attribute-based decomposition. Boost cart performance for large bundles with level-based loading and enhanced caching. Gain control over the Industries CPQ Cart with custom record types, pricing precision, and customizable fields. Ensure transactional accuracy by preserving original contract pricing, and correctly retaining asset status during attribute updates.

- **[Optimize Invocable Actions User Access with New Permission Set](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_optimize_invocable_actions_user_access_with_new_permission_set.htm&release=260&type=5)**  
    Simplify permission management by granting precise access to the prebuilt invocable actions in the Communication, Media, and Energy & Utilities managed package. To ensure that your users maintain access to the necessary invocable actions, migrate from the managed package licenses to the permission set licenses, and use the CME Agentforce permission set.
- **[Integrate DRO with Industries CPQ](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_integrate_dro_with_industries_cpq_for_advanced_order_management.htm&release=260&type=5)**  
    Enable streamlined order operations by connecting Industries CPQ with Dynamic Revenue Orchestrator (DRO) within a unified platform. This integration supports existing Enterprise Product Catalog (EPC) structures, without the need for commercial and technical catalog migration. The DRO system facilitates fulfillment by decomposing complex products into technical products based on attribute rules, product hierarchies, custom order fields, and defined decomposition relationships. Use the DRO Decomposition and Fulfillment workspace to streamline your entire order lifecycle by creating detailed, end-to-end orchestration plans. Gain full control over complex scenarios as DRO efficiently processes advanced orders like Change of Plan, In-flight Amendments, and sub-actions. DRO comprises features such as order management console, fallout, and jeopardy management and order priorities.
- **[Optimize Performance for Complex Carts with Level-Based Pagination for Standard Cart APIs](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_optimize_performance_for_complex_carts_with_level_based_pagination.htm&release=260&type=5)**  
    Provide an improved user experience for your Industries CPQ Cart with large product bundles with deep hierarchies. Achieve reduced loading time and Apex Governor limit by implementing a level-based approach to loading the cart content. You can load the top-level items first, followed by their first-level children.
- **[Enhance Asset to Order Conversion with New Record Type Field](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_enhance_asset_to_order_conversion_with_new_record_type_fields.htm&release=260&type=5)**  
    Customize orders by defining your preferred record type value in the API payload. Include the RecordTypeId in the InputField parameter when converting an asset to order under the Standard Cart API’s assetToOrder action.
- **[Streamline Cart Operations and Data Updates with Advanced Caching](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_streamline_cart_operations_and_data_updates_with_advanced_caching.htm&release=260&type=5)**  
    Provide an effortless user experience in the Industries CPQ cart operations. Guarantee uninterrupted availability for critical pricing updates and configuration data. This capability extends even to massive datasets with the high-performance Enhanced Caching Mode.
- **[Get Pricing Benefits by Retaining Original Asset Price in Standard Cart APIs](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_get_pricing_benefits_by_retaining_original_asset_price_in_standard_cart_apis.htm&release=260&type=5)**  
    Provide an elevated user experience by retaining the original contract price. Retain the pricing discounts and minimize billing disputes even when updating the nonimpacting pricing attributes for the user. Manage all the subscriptions and assets while preserving their pricing advantage.
- **[Gain More Control Over Your Industries CPQ Cart with New Line Item Fields](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_gain_more_control_over_your_industries_cpq_cart_with_new_line_item_fields.htm&release=260&type=5)**  
    Elevate your experience with a more relevant Industries CPQ Cart view. With the new Type and Formatter fields, you can personalize the cart as per your preference.
- **[Get Accurate Line Item Pricing Values with Improved Decimal Precision](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_get_accurate_line_item_pricing_values_with_improved_decimal_precision.htm&release=260&type=5)**  
    Achieve data clarity and consistency with precise line item values up to five decimal points. You can set the preferred precision to control the number of decimal digits appearing in the pricing line item of the Enhanced LWC Cart.
- **[Achieve Transactional Integrity with a Single Click](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_achieve_transactional_integrity_with_single_click.htm&release=260&type=5)**  
    Provide a unified experience to global customers, preserving transactional accuracy in your Industries CPQ cart. Prevent potential billing errors for your customers by displaying the order and pricelist currency, regardless of their currency setting.
- **[Prevent Unnecessary Action Status Updates During MACD Operations](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_prevent_unnecessary_action_status_updates_during_move_add_change_delete_macd.htm&release=260&type=5)**  
    Preserve the Existing status on asset line items when Move, Add, Change, Delete (MACD) rules update attribute properties without altering the actual values. Industries CPQ compares original and current values to ensure only actual data modifications trigger a Change status. This logic prevents unnecessary processing errors in downstream Order Management systems.
- **[Support Larger-Scale Assets with Extended Asset Line Numbering](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_support_larger_scale_assets_with_extended_asset_line_numbering.htm&release=260&type=5)**  
    Maintain unique identifiers for high-volume accounts by expanding your asset identification scale. You can manage up to 9,999,999 root assets without any duplicate numbering issues during assetization. This enhancement ensures line number uniqueness within the context of each account.
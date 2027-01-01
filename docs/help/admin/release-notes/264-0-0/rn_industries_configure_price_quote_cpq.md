---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a4f050b0ab26599d1267bce3372803a545152d4afb3f3fde93cc378fb3779c0
title: Industries Configure, Price, Quote (CPQ)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_industries_configure_price_quote_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_industries_configure_price_quote_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b27d75d30d584b2e2675207b52b4c4f6fcf76ec1d844d3c973e0e1d4e03a5e5
description: Improve performance, flexibility, and reliability across Industries CPQ Cart and Pricing APIs. The primary benefits include mass discount support for up to 50,000 line items, faster GetCartItems responses with attribute filtering, strict validation mode for MultiEdit API, enhanced cart template eligibility checks, and a cleaner configuration experience with correctly hidden attributes.
products:
  - Cross Cloud
release: "264"
---
# Industries Configure, Price, Quote (CPQ)

Improve performance, flexibility, and reliability across Industries CPQ Cart and Pricing APIs. The primary benefits include mass discount support for up to 50,000 line items, faster GetCartItems responses with attribute filtering, strict validation mode for MultiEdit API, enhanced cart template eligibility checks, and a cleaner configuration experience with correctly hidden attributes.

- **[Apply Mass Discounts to Enterprise-Scale Quotes](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_apply_mass_discounts_to_enterprise_scale_quotes_without_system_failures.htm&release=264.0.0&type=5)**  
    Provide an improved user experience to close and win large enterprise deals faster. Sales reps can apply mass discounts to quotes or orders that contain up to 50,000 line items and over 4,000 root items without interruptions. Previously the designated limit caused failures on large quotes. The CPQ\_StartMassDiscountExpanded Integration Procedure slices root items into smaller chunks and processes them sequentially in the background across multiple batches using iterative looping counters.
- **[Optimize GetCartItems Responses by Filtering Unwanted Attributes](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_optimize_getcartitems_responses_by_filtering_unwanted_attribute_data.htm&release=264.0.0&type=5)**  
    Get faster, lighter GetCartItems API responses by excluding unwanted attributes and attribute categories from your cart data without affecting pricing, validation, or eligibility. For even greater control, use the Skinnify approach to return only the attribute-specific metadata that your application needs with no recompile or data setup required. The GCITrimFieldsToInclude field set on QuoteLineItem and OrderItem controls which product and pricing fields appear at the root of each line item. The pciFields URL parameter controls whether product child item fields are included at root level.
- **[Maintain Data Integrity with MultiEdit API Validation and Pricing Checks](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_ensure_data_integrity_with_multiedit_api_validation_and_pricing_checks.htm&release=264.0.0&type=5)**  
    Provide an elevated user experience by halting database updates when validation or pricing errors occur during MultiEdit API execution. The MultiEditStrictValidationMode setting maintains quote accuracy and protects revenue. The API checks when pricing calculations or validation rules fail, and returns a detailed error payload. You can adopt this error-handling behavior at your own pace without breaking existing user integrations. The API posthook implementation supports adding a custom message to the list of messages, if required.
- **[Enforce Template Access Controls and Validate Product and Promotion Eligibility at Save and Apply](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_maintain_accurate_cart_templates_by_validating_product_and_promotion_eligibility.htm&release=264.0.0&type=5)**  
    Quote and Order Templates include a built-in security model that keeps sensitive pricing and product configurations visible only to specific people. The draft templates stay hidden from sales reps until approval and blocking of direct deletes to ensure controlled cleanups. Admins have complete CRUD access and can invoke all API-level operations. Standard users can read templates and invoke a subset of API-level operations, which are get, search, and apply. Golden users have CRUD access to the shared and owned records, along with access to all API-level operations. When saving or applying a template, Industries CPQ validates all products and promotions are orderable, active, context-qualified, and within their effective date range before committing any configuration. This implementation surfaces the disqualified products with clear, actionable error messages, and only valid pricing goes ahead during both save and apply flows.
- **[Accelerate High-Volume Cloning Operations with the cloneItems API](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_accelerate_high_volume_cloning_operations_with_the_cloneitems_api.htm&release=264.0.0&type=5)**  
    Improve scalability for larger data shapes that previously failed or timed out by setting noResponseNeeded to true in the cloneItems API requests. Eliminate resource limit exceptions and maintain high-volume replication operations running smoothly in the background by skipping non essential response formatting.
- **[Display Only Relevant Attributes during Group Cart Bulk Change Operations](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_display_only_relevant_attributes_in_group_cart_bulk_change_configuration.htm&release=264.0.0&type=5)**  
    Provide a consistent and clean configuration user experience by hiding attributes marked as hidden on the Configure page during Group Cart Bulk Change operations. The Group Cart Bulk Change flow matches the enhanced LWC Cart of Industries CPQ, showing only the attributes that your users choose to interact with.
- **[New and Changed Objects in CME Managed Package](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_new_and_changed_objects_in_cme_managed_package.htm&release=264.0.0&type=5)**  
    Do more with the new CME managed package custom object.
- **[Stability and Accuracy Enhancements for CME Managed Package](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_stability_and_accuracy_enhancements_for_cme_managed_package.htm&release=264.0.0&type=5)**  
    We made several updates across cart promotions, basket-to-cart conversion, Template APIs, attribute processing, and delta deployments.
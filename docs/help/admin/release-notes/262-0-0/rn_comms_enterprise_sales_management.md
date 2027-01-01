---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a3ae4dcd61d6bcafde295f3399c76ae4010dc78790a4bbb593525b0167278dc
title: Enterprise Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_enterprise_sales_management.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16be4b8c0424a3df3ee76bb23d177491431e0dd28760d65f14070c957cf1eacb
description: Capture and reuse configurations with cart templates, automate quote cloning via invocable APIs, and assign values to read-only or hidden attributes in enterprise quotes. Process multiple sub-order creations simultaneously to streamline complex enterprise quoting and order management workflows. Plan for Winter ’27 feature retirements.
products:
  - Cross Cloud
release: "262"
---
# Enterprise Sales Management

Capture and reuse configurations with cart templates, automate quote cloning via invocable APIs, and assign values to read-only or hidden attributes in enterprise quotes. Process multiple sub-order creations simultaneously to streamline complex enterprise quoting and order management workflows. Plan for Winter ’27 feature retirements.

- **[Automate Complex Quote Recreations Using Deep Clone APIs](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_automate_complex_quote_recreations_using_deep_clone_apis.htm&release=262.0.0&type=5)**  
    Replicate enterprise, multi-site, and single-site quotes using an invocable API to eliminate manual rebuilding of complex deal structures. Empower your admins and sales reps to perform deep clones that preserve all line items, pricing overrides, and hierarchical relationships without using a user interface. Integrate these actions into custom automated workflows to build high-scale agentic experiences.
- **[Handle Multiple Sub-Order Creations and Submissions Simultaneously](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_handle_multiple_sub_order_creations_simultaneously.htm&release=262.0.0&type=5)**  
    Maximize your throughput by processing multiple quote-to-order conversions simultaneously across various business accounts. The system intelligently groups requests by account to allow the simultaneous creation and submission of multiple sub-orders, reducing processing delays.
- **[Assign Member Values to Read-Only and Hidden Attributes in Enterprise Quotes](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_assign_member_values_to_read_only_hidden_attributes_in_enterprise_quotes.htm&release=262.0.0&type=5)**  
    The Quote Member Binding (QMB) in enterprise quotes now supports data mapping for read-only and hidden attributes, provided the mappings are explicitly defined in the Business Rules Engine setup. This speeds up quote creation by removing manual work.
- **[Capture and Reuse Product Configurations with Cart Templates](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_capture_and_reuse_product_configurations_with_cart_templates.htm&release=262.0.0&type=5)**  
    Standardize your sales process by converting existing product configurations from a cart into reusable templates. Sales reps can use these preconfigured templates when creating enterprise quotes, making the quoting process faster and more consistent.
- **[Control Asset Viewer Actions with a Custom Permission](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_control_asset_viewer_actions_with_a_custom_permission.htm&release=262.0.0&type=5)**  
    Streamline and enhance security across asset workflows by managing access for two user actions via the Add Assets to Enterprise Quotes custom permission in Enterprise Sales Management: the Change to Quote action in the Asset Viewer table and the Add Asset action in the Summary table.
- **[Read Data More Easily with Optimized Table Layouts](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_read_data_more_easily_with_optimized_table_layouts.htm&release=262.0.0&type=5)**  
    Read data more easily with responsive column widths and optimized spacing inside tables in Enterprise Sales Management.
- **[Einstein Quick Quote for Enterprise Sales Management Is Scheduled for Deprecation](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_einstein_quick_quote_for_esm_is_scheduled_for_deprecation.htm&release=262.0.0&type=5)**  
    Einstein Quick Quote for Enterprise Sales Management is scheduled for deprecation in Winter '27. You can no longer use Einstein Quick Quote in Enterprise Sales Management orgs on Winter '27 and later.
- **[Other Changes in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_other_changes_in_enterprise_sales_management.htm&release=262.0.0&type=5)**  
    Prepare for the retirement of features in Enterprise Sales Management in Winter ’27.
- **[Accelerate Large-Scale Price Overrides by Using Bulk Price Update API](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_accelerate_large_scale_price_overrides_by_using_bulk_price_update_api.htm&release=262.0.0&type=5)**  
    Streamline complex deal negotiations by applying distinct, per-line-item price overrides across thousands of products in a single request. Powered by an asynchronous Apex batch job, the Bulk Price Update API automates manual overrides and updates `QuoteLineItem` records directly without cloning carts. This cuts processing overhead, prevents UI blocking, and scales safely within Salesforce Platform limits.
- **[Update Product Attributes in Bulk on Large Quotes by Using an Asynchronous API](https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_update_product_attributes_in_bulk_on_large_quotes.htm&release=262.0.0&type=5)**  
    Update product attributes across multiple quote line items in a single request, eliminating manual, line-by-line configuration. The Bulk Attribute Update API processes large-scale updates asynchronously in the background, for fast, accurate quote configuration, even for complex deals with hundreds of line items.
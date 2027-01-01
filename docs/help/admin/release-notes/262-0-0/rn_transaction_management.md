---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03b1dcc57d8878dfa0b6a52ed7363c80df4588dad654e5af07ddacec00a6f657
title: Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_transaction_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 202bd3c3736538ddd8c22771d3efbce0d8d5da424e4871aea4d60aee8b499aa5
description: Manage quotes and orders more efficiently with improved performance and flexibility across the transaction lifecycle. Review product attributes in Sales Transaction Line Editor and work with highly configurable products by using increased attribute capacity and an improved layout in the editor. Simplify deal management by cloning transactions with all related records, managing ramp schedules, and selling product variations. Gain better insight into quote data and tax information, and control access to pricing processes.
products:
  - Cross Cloud
release: "262"
---
# Transaction Management

Manage quotes and orders more efficiently with improved performance and flexibility across the transaction lifecycle. Review product attributes in Sales Transaction Line Editor and work with highly configurable products by using increased attribute capacity and an improved layout in the editor. Simplify deal management by cloning transactions with all related records, managing ramp schedules, and selling product variations. Gain better insight into quote data and tax information, and control access to pricing processes.

- **[Enhance Attribute Visibility in the Sales Transaction Line Editor](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_enhance_attribute_visibility_in_the_sales_transaction_line_editor_side_panel.htm&release=262.0.0&type=5)**  
    Your sales reps can now view up to 200 product attributes for each quote line in the Sales Transaction Line Editor side panel. Attributes use defined display names, and attributes marked as hidden are excluded to improve clarity.
- **[Work More Efficiently with the Enhanced Sales Transaction Line Editor](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_sales_transaction_line_editor_layout.htm&release=262.0.0&type=5)**  
    The Sales Transaction Line Editor (STLE) no longer has a fixed height limit, providing more room to work. The STLE now scales to fill the browser window, maximizing the page real estate to provide a larger, more comprehensive view of quotes and orders. Your sales reps can efficiently view and edit more line items in a single view, with less page scrolling.
- **[Preserve Group Ramp Schedules When Cloning Quotes and Orders](https://help.salesforce.com/s/articleView?id=release-notes.rn_preserve_group_ramp_schedules_when_cloning_quotes_and_orders.htm&release=262.0.0&type=5)**  
    Your sales reps can now clone quotes and orders with group ramp schedules while retaining the original schedule structure. Amendment and renewal quotes with ramp schedules also preserve ramp and segment relationships after cloning. This update reduces manual corrections and helps maintain accurate ramped transactions.
- **[Clone Quotes and Orders with All Related Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_clone_quotes_and_orders_with_complete_related_records.htm&release=262.0.0&type=5)**  
    Your sales reps can now clone quotes and orders while retaining all related records, including custom objects, bundles, standalone lines, ramps, and associated actions for amendment, renewal, and cancellation quotes. This enhancement reduces manual rework and maintains consistency with the original transaction.
- **[Sell Product Variations in Quotes and Orders](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_product_variations_in_quotes_and_orders.htm&release=262.0.0&type=5)**  
    Sales reps can now sell different versions of a single base product, such as size or color, after you set up product variations in your catalog. Find and add product variations to quotes and orders by using Browse Catalog and Quick Add on the Sales Transaction Line Editor (STLE). Sales reps can view the specific variation attributes in the side panel to ensure accuracy before saving.
- **[Simplify Multi-Year Quoting by Using a Guided Ramp Schedule](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_guided_ramp_schedules.htm&release=262.0.0&type=5)**  
    Use a guided flow to generate multi-year ramp schedules instead of manually cloning segments. Include trial periods, and select whether to place prorated segments at the beginning or end of a contract to align with your customer's needs. Sales reps can preview and fine-tune the entire schedule before saving changes to the quote.
- **[Renew Ramped Assets Early to Secure Future Revenue](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_early_renewal_of_ramped_assets.htm&release=262.0.0&type=5)**  
    Proactively strengthen customer relationships and increase lifetime value by renewing multi-year ramp schedules before they expire. Sales reps can select ramped assets for early renewal to terminate existing segments and consolidate subscriptions under a single, forward-looking ramp schedule. Get accurate financial reporting by generating credit lines for terminated periods while your reps negotiate new terms for the renewal period.
- **[Adjust Start Dates and Extend Ramp Segments on Amendments](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_adv_ramp_amendments.htm&release=262.0.0&type=5)**  
    Sales reps and deal teams can now change the start date of an auto-generated ramp schedule on an amendment quote. They can also extend the final ramp segment directly or add more segments during an amendment or early renewal quote. Previously, these adjustments required abandoning the existing quote and starting over.
- **[Handle Complex Product Configurations with More Attributes](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_handle_complex_product_configurations_with_increased_attribute_capacity.htm&release=262.0.0&type=5)**  
    Manage complex and highly configurable quotes in standard transactions by increasing the number of product attributes up to 10,000 across all quote lines.
- **[Process More Records for Each Transaction](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_process_more_records_per_transaction_with_increased_persistence_size.htm&release=262.0.0&type=5)**  
    Increase the number of records persisted for each transaction to reduce saving cycles and improve efficiency for high-volume operations.
- **[Strengthen Document Builder with Robust Service Architecture](https://help.salesforce.com/s/articleView?id=release-notes.rn_tm_docbuilder_performance_for_high_volume_data.htm&release=262.0.0&type=5)**  
    Document Builder now runs on a robust, high-scale framework designed to handle your most complex business document needs. This architectural evolution ensures consistent performance and reliability as your organization’s volume of work orders and service appointments grows.
- **[Track Quote and Tax Data with Enhanced Object Visibility](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_quote_objects_visibility.htm&release=262.0.0&type=5)**  
    You can now track deal changes and business processes more efficiently with reports on Quote Line Item History and Quote Action records. Improve tax transparency, and view, edit, and add custom tax amounts by using the new Quote Item Tax Item object. Customize the Quote list view by adding custom buttons and quick actions to manage bulk updates or automated quote creation.
- **[Secure Data Access for Pricing with Elevated Permissions](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_secure_data_access_for_pricing.htm&release=262.0.0&type=5)**  
    Have business continuity during sales transaction pricing while protecting sensitive data from unauthorized access. Turn on Elevated Data Access for Pricing Quotes and Orders and Procedure Plan Orchestration for Pricing and restrict fields from the context by using custom Apex hooks. The pricing engine accesses the data internally to make sure that a transaction price is correct, but users without field-level security can’t query, view, or modify the fields used to calculate pricing.
- **[Changed Connect REST API in Transaction Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_changed_connect_rest_api_request_bodies.htm&release=262.0.0&type=5)**  
    Query a specific set of fields on an sObject rather than all fields to improve performance. Use the enhanced Read Sales Transaction API to accept an sObject name along with the specific field names to query.
- **[New Invocable Action in Transaction Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_new_invocable_action_in_transaction_management.htm&release=262.0.0&type=5)**  
    Automate the cloning of quotes and orders along with their related records to streamline sales processes and reduce manual effort.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 717bbc5ab7801513ce8b396ddec244e7917b6e104ba80e8aed5f243ed92e89dc
title: Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_manufacturing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_manufacturing.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8dbe7ee2c806f833470d0a833f4f296d0624b5a989566ef5575f8b3248231a2
description: Discover new capabilities in Manufacturing that enhance efficiency across inventory, appraisals, and sales agreement workflows. From sample management and inventory allocation to data filtering and improved discoverability, these updates help you manage operations with greater accuracy and ease.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Manufacturing

Discover new capabilities in Manufacturing that enhance efficiency across inventory, appraisals, and sales agreement workflows. From sample management and inventory allocation to data filtering and improved discoverability, these updates help you manage operations with greater accuracy and ease.

Manufacturing Cloud is now Agentforce Manufacturing. You may see references to Manufacturing Cloud in our application and documentation.

- **[Agentforce for Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_agentforce_introduction.htm&release=260&type=5)**  
    Scale operations and increase productivity with Agentforce for Manufacturing. New AI-driven capabilities support sales, service estimation, and proactive maintenance. Users can streamline product searches, quote creation, entitlement handling, and pricing calculations, while the agent reduces manual effort and ensures a more accurate outcome.
- **[Manufacturing for Sales](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_sales_introduction.htm&release=260&type=5)**  
    Optimize product sample management and streamline the full lifecycle from request to fulfillment and feedback within a unified ecosystem. Easily manage large sales agreements by viewing up to 20 product lines per page. Use enhanced filters to quickly narrow down associated products, making it faster to track, analyze, and update specific product details.
- **[Manufacturing for Services](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_services_introduction.htm&release=260&type=5)**  
    Enhance operational efficiency with new capabilities that streamline inventory management. Allocate and count inventory with greater accuracy, manage time sheets, and accelerate recall handling with pre-built templates.
- **[Allocate Inventory Efficiently Across Locations](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_track_inventory_status_and_allocate_stock_for_accurate_order_fulfillment.htm&release=260&type=5)**  
    Manage inventory allocation for sales orders and work orders across multiple locations with accurate, real-time visibility. View stock statuses, such as on-hand, allocated, and available, and soft-reserve inventory for specific orders. Assign inventory to orders to prevent overcommitment, and maintain accurate inventory visibility, even during high-volume, concurrent transactions. This helps prevent stock conflicts, improves tracking accuracy, and supports smarter, more efficient fulfillment decisions.
- **[Enhance Search Experience with Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_criteria_based_search_and_filter.htm&release=260&type=5)**  
    Criteria-Based Search and Filter (CBSF) now provides a more intuitive and reliable search experience with consistent data display and clear visibility into when data was last updated. Date-time fields appear in the user’s timezone using standard Salesforce formatting, and currency fields display symbols instead of codes. Any Word Search is enabled by default in all orgs, and users can view the Last Refreshed Date for search results, enhancing clarity and efficiency.
- **[Extend Stage Management to Additional Manufacturing Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_enable_stage_management_for_more_mfg_objects.htm&release=260&type=5)**  
    Implement stage management across more Manufacturing objects such as Asset, Fleet, Appraisal, Appraisal Item, Product Service Campaign Group Definitions and Product Service Campaign Group Causal Item. Provide a structured, traceable, and controlled process for managing the life-cycle of Manufacturing business operations through defined stages. Maximize service efficiency, reduce turnaround time, and enhance customer lifetime value.
- **[Optimize Channel Operations with Enhanced Channel Revenue Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_optimize_channel_operations_with_enhanced_channel_revenue_management.htm&release=260&type=5)**  
    Channel Revenue Management now provides enhanced control and efficiency across partner inventory and incentive programs. New features include Stock Rotation Incentives, allowing partners to return or scrap aging stock for rotation credits, while maintaining financial control through precise budget allocation and tracking. Incentive budgets can now be defined, allocated, and monitored across partners and programs. Operational efficiency is improved with integrated workflows for partner submission, eligibility validation, claim creation, and budget tracking.
- **[Access Manufacturing Features and Setup in One Place](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_salesforce_go.htm&release=260&type=5)**  
    Salesforce Go now supports a broader range of Manufacturing features that you can configure and manage from a single location in Setup. Implement features faster, reduce context switching, and simplify setup across your org.
- **[New and Changed Objects for Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_new_and_changed_objects.htm&release=260&type=5)**  
    Manufacturing includes these new and changed objects.
- **[New Connect REST API for Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_connect_api_resources.htm&release=260&type=5)**  
    Learn more about the new connect API resources available in Manufacturing.
- **[New and Changed Metadata Type in Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_metadata_type.htm&release=260&type=5)**  
    Make the most of the new and changed metadata types in Manufacturing.
- **[New Apex Namespace in Manufacturing](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_namespace_ind_mfg_sample_mgmt_apex.htm&release=260&type=5)**  
    Learn more about the new Apex namespace available in Manufacturing.

## New and Enhanced Common Features for Manufacturing

Manufacturing includes access to some features that are available across clouds and products in Industries. Use these features to extend and customize Manufacturing Cloud based on your business needs.

- [Action Launcher](https://help.salesforce.com/s/articleView?id=release-notes.rn_action_launcher.htm&release=258&type=5&language=en_US)
    
    Make recommendations available in companion orgs to help teams quickly resolve customer issues. Deploy file-based data kits to configure Recommended Actions.
- [Asset Service Lifecycle Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_asset_service_lifecycle_management.htm&release=258&type=5&language=en_US)
    
    Quickly find and manage inventory with enhanced batch-level details and search capabilities, improving accuracy and streamlining your inventory processes. Timesheet and labor cost enhancements simplify time tracking, bulk entries, shift differential management, and error correction on mobile devices.
- [Business Rule Engine](https://help.salesforce.com/s/articleView?id=release-notes.rn_business_rules_engine_intro.htm&release=258&type=5&language=en_US)
    
    Build more granular business-specific configurations by further categorizing Usage Types available in your Salesforce product into Usage Subtypes. Usage Subtype values are available to you depending on your industry solution and permission sets. Asynchronous processes in decision tables now create events when they are completed.
- [Connected Assets](https://help.salesforce.com/s/articleView?id=release-notes.rn_connected_assets.htm&release=258&type=5&language=en_US)
    
    Connect, monitor, and control assets in real time to drive smarter service operations. Define asset structures, collect telemetry data, trigger remote actions, and integrate with Digital Twin to optimize performance, reduce downtime, and enable proactive service delivery.
- [Context Service](https://help.salesforce.com/s/articleView?id=release-notes.rn_context_service_intro.htm&release=258&type=5&language=en_US)
    
    Sort and filter data with context filters to retrieve precise and contextually relevant data with dynamic data filters in Context Service. Ensure continuous data flow across applications by modifying mappings without deactivating context definitions. The Time To Live (TTL) value of context instances created by Apex and flows is set to 10 seconds instead of 30 seconds.
- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_processing_engine.htm&release=258&type=5&language=en_US)
    
    DPE now offers a debugging feature in beta for CRMA jobs, providing enhanced visibility into failures and outputs to empower users and reduce support reliance. Write back transformed data directly to data model objects (DMOs) using the Data Cloud runtime, with options to create DMOs and validate data types. Writeback nodes are updated to support upserting records with an External ID, improving data sync across different systems. Three new formula functions have been added to give you more control and flexibility in data transformation. The Data Cloud runtime now includes functionality such as composite and custom nodes, the ability to write back to new DLOs, and a debug mode for saving node output record counts.
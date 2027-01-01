---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8a667ade10414a7e2afba653444584a86bcce44334a034e137e371c75010155
title: Lightning Web Components for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_description_for_work_order_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_description_for_work_order_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5c00c2ad7d478bae90748d69e3b6e03ecedc32abff17baa68b9ac919e88cac8
description: WOE is made more modular, comprehensive, and customizable by using LWC, Lighting Messaging Services (LMS), and flows. This section lists the technical specifications for each out-of-the-box (OOTB) LWC, including its purpose, inputs, and events.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Lightning Web Components for Work Order Estimation

WOE is made more modular, comprehensive, and customizable by using LWC, Lighting Messaging Services (LMS), and flows. This section lists the technical specifications for each out-of-the-box (OOTB) LWC, including its purpose, inputs, and events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

Use these LWC components to customize Work Order Estimation.

- Add Work Source for Work Estimation
- Show Coverages
- Work Type Actions for Work Estimation
- Show Work Type Details
- Delete Records for Work Estimation
- Work Estimation CUD Operations Handler
- Enter Quote Details
- Orchestrate Lightning Message Service Events
- Finalize Quote Approval
- Pricing Orchestrator for Work Estimation
- Display Work Estimation Quote Detail
- Custom Navigation for Work Estimation
- Screen Header
- Display Child Work Orders
- Display Quote Line Items for Work Source

If you add an LWC or replace an LWC on any page, make sure that the new or replaced LWC correctly handles the events that it publishes and listens to.

- **[Add Work Source for Work Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_work_source_for_work_estimation_lightning_web_component.htm&release=264.0.0&type=5)**  
    Provides a guided, multi-screen process to select and add various types of work sources to the quote. You can add work sources such as Asset, QLI, Order Product, and Work Type Group to your current Quote.
- **[Show Coverages](https://help.salesforce.com/s/articleView?id=xcloud.aslm_show_coverages.htm&release=264.0.0&type=5)**  
    Select, modify, or view coverage for any specific work source.
- **[Work Type Actions for Work Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_work_type_actions_for_work_estimation.htm&release=264.0.0&type=5)**  
    Add or edit products and Quote Line Items (QLIs) of a specific work type within a work source.
- **[Show Work Type Details](https://help.salesforce.com/s/articleView?id=xcloud.aslm_show_work_type_details.htm&release=264.0.0&type=5)**  
    View the details of work types and their associated Quote Line Items (QLIs) for a specific work source. You can also apply discounts to coverages from the QLI's discount field.
- **[Delete Records for Work Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_delete_records_for_work_estimation.htm&release=264.0.0&type=5)**  
    Provides functions to cancel work orders and delete components from a quote, such as removing an entire work source or just the lines of a specific work type.
- **[Work Estimation CUD Operations Handler](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_work_estimation_cud_operations_handler.htm&release=264.0.0&type=5)**  
    Use this LWC to listen to ‌LMS events related to create, update, and delete (CUD) operations. When these events are received, the LWC triggers the relevant APIs to manage records for quotes, work sources, line items, and work orders.
- **[Enter Quote Details](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_enter_quote_details.htm&release=264.0.0&type=5)**  
    Capture the mandatory quote details for creating or updating a quote. Your quote can include details such as name, price book, and optional address.
- **[Orchestrate Lightning Message Service Events](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_orchestrate_lightning_message_service_events.htm&release=264.0.0&type=5)**  
    Use this LWC to orchestrate UI events like modal openings, hyperlink redirections, and messages triggered by clicking other components. This manages the global lightning spinner by having it listen to the loaderstatus event to show an operation in progress.
- **[Finalize Quote Approval](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_finalize_quote_approval.htm&release=264.0.0&type=5)**  
    Set a quote to approve or reject status stating a reason in the description. It creates new work orders or merges work orders under the existing parent work order conditionally.
- **[Pricing Orchestrator for Work Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_pricing_orchestrator_for_work_estimation.htm&release=264.0.0&type=5)**  
    You can combine quote line items (QLIs) and their chosen coverages into a Pricing Data output. This output is compatible with the Work Estimation Coverages Context or other extensions.
- **[Display Work Estimation Quote Detail](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_display_work_estimation_quote_detail.htm&release=264.0.0&type=5)**  
    This LWC displays basic quote details and dynamically selects one of two layouts, showing an additional field if the quote is linked to a work order.
- **[Custom Navigation for Work Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_custom_navigation_for_work_estimation.htm&release=264.0.0&type=5)**  
    Shows a set of footer options on the screen, where each option is set up to trigger a specific event once you select it.
- **[Screen Header](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lighting_web_component_screen_header.htm&release=264.0.0&type=5)**  
    Displays a screen heading, using either predefined or custom text.
- **[Display Child Work Orders](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_display_child_work_orders.htm&release=264.0.0&type=5)**  
    Streamlines the work estimation process by allowing you to find and import line items from existing work orders directly into a quote.
- **[Display Quote Line Items for Work Source](https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_display_quote_line_items_for_work_source.htm&release=264.0.0&type=5)**  
    Provides a comprehensive interface for managing the work sources on a quote, including their associated work types, QLIs, and coverages.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e3e87f89dd489f3ea1aee981512bee8b01d48e0c8afe199263fe767048af45
title: Product Configurator Flow Screen Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_screen_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_screen_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eae66c881383d5064edcc93df6aa130d4c5b8977800f0f347d6c1a4dcdfa5848
description: Product Configurator provides a sample flow, Default Product Configurator Flow. The default flow contains a screen element with components that collect and display information in Product Configurator. For information on each screen component, including its responsibilities and properties, see the topics linked here.
products:
  - Revenue Cloud
release: "264"
---
# Product Configurator Flow Screen Components

Product Configurator provides a sample flow, Default Product Configurator Flow. The default flow contains a screen element with components that collect and display information in Product Configurator. For information on each screen component, including its responsibilities and properties, see the topics linked here.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

- **[Breadcrumbs](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_breadcrumbs.htm&release=264.0.0&type=5)**  
    Breadcrumbs shows the navigation path through the product bundle hierarchy in Product Configurator. The component displays clickable breadcrumb links so users can move between levels, such as root product → option group → option. Breadcrumbs has no output properties and doesn’t listen to any events.
- **[Data Manager](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_data_manager.htm&release=264.0.0&type=5)**  
    Data Manager is the state management and orchestration component for Product Configurator. This component stores product data and uses flow events to propagate the data to other components on the flow screen.
- **[Footer](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_footer.htm&release=264.0.0&type=5)**  
    Footer is the action bar at the bottom of Product Configurator. The component shows validation messages and action buttons. Footer publishes Lightning Message Service (LMS) events to Data Manager when users click these actions. Button visibility depends on context, such as nested product, preview mode, instant pricing, validation, and so on. Footer has no output properties and doesn’t listen to any events.
- **[Header](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_header.htm&release=264.0.0&type=5)**  
    Header, also called Config Header, is a control panel component that displays the configuration header with toggles, tabs, and informational banners at the top of Product Configurator. The component provides controls for users to toggle instant pricing, validation, and layout modes, and to navigate between multiple root products via tabs. Header has no output properties, and doesn’t listen to any events.
- **[Messages](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_messages.htm&release=264.0.0&type=5)**  
    Messages is a UI display component that renders validation messages to Product Configurator users. The component shows messages in an expandable accordion and filters messages by severity, either Error, Warning, or Info. Messages has no output properties, and doesn’t listen to or fire any events.
- **[Option Groups](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_option_groups.htm&release=264.0.0&type=5)**  
    Option Groups is the container component that shows child products organized into groups. The component manages option selection, dynamic option addition, cloning, and search navigation. Option Groups has no output properties.
- **[Product Attributes](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_product_attributes.htm&release=264.0.0&type=5)**  
    Product Attributes is the container component that shows product attributes in Product Configurator. The component organizes attributes by category and supports multiple display modes, including tabs, sections, and accordions. Product Attributes has no output properties and doesn’t listen to any events.
- **[Product Header](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_product_header.htm&release=264.0.0&type=5)**  
    Product Header shows product information at the top of each product or option in Product Configurator. The component shows product name, description, image, quantity input, pricing, and Product Selling Model (PSM) selection. It's a UI presentation component that publishes user changes via Lightning Message Service (LMS) events. Product Header has no output properties.
- **[Summary](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_summary.htm&release=264.0.0&type=5)**  
    Summary is a UI display component that renders the pricing summary section in Product Configurator. The component displays the current product's pricing information, including one-time, monthly, and annual totals, along with a hierarchical breakdown of child products and their prices. Summary has no output properties, and doesn’t listen to or fire any events.
- **[Transaction Header](https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_transaction_header.htm&release=264.0.0&type=5)**  
    Transaction Header is a navigation and control component that displays a header with a dynamic Back or Cancel button at the top of Product Configurator. The component allows users to exit the configurator and navigate back to the parent transaction record. Transaction Header has no output properties and doesn’t listen to any events.
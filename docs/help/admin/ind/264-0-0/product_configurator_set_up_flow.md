---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac65a9458a80a40ba45b1f68d352b1154748befb68e49f0735f690532d3c3a81
title: Set Up Your Product Configuration Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_set_up_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc320d92337c9e79ce05c33483ac4eb401efdc4eced6766d62890ded1f095acf
description: Clone the Default Product Configurator Flow and customize it according to your business needs to manage the Product Configurator interface layout and the product information shown on it. Maintain your customized configuration flows and update them with the latest attributes to make sure new features work as expected, and you retain a smooth configuration experience.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Your Product Configuration Flow

Clone the Default Product Configurator Flow and customize it according to your business needs to manage the Product Configurator interface layout and the product information shown on it. Maintain your customized configuration flows and update them with the latest attributes to make sure new features work as expected, and you retain a smooth configuration experience.

- **[Clone and Customize the Default Product Configurator Flow](https://help.salesforce.com/s/articleView?id=ind.product_configurator_clone_the_default_product_configurator_flow.htm&release=264.0.0&type=5)**  
    Use the Default Product Configurator Flow as a template to design a product configurator flow that determines the layout for presenting customizable product-related information in the user interface.
- **[Configure Editable Context Fields for Product Option Cards](https://help.salesforce.com/s/articleView?id=ind.product_configurator_context_fields_flow_setup.htm&release=264.0.0&type=5)**  
    Enable sales reps to edit context fields directly from the product option cards during bundle configurations. Context fields are derived from the configured context definition and differ from product attribute fields.
- **[Configure Attribute Display on Product Option Cards](https://help.salesforce.com/s/articleView?id=ind.product_configurator_attribute_display_flow.htm&release=264.0.0&type=5)**  
    Show product attributes on the product option cards, where sales reps can edit them during bundle configurations.
- **[Make Product Names Editable in Product Option Cards](https://help.salesforce.com/s/articleView?id=ind.product_configurator_make_product_names_editable.htm&release=264.0.0&type=5)**  
    Give sales reps access to edit product names from the product option cards during bundle configurations.
- **[Select Context Attributes to Improve Configurator Performance](https://help.salesforce.com/s/articleView?id=ind.product_configurator_select_context_attributes.htm&release=264.0.0&type=5)**  
    Select specific context attributes that you want the Configuration API to query and return, instead of it returning all of them by default. Your selection narrows the query and the response to the data that your configurations need, so Product Configurator responds faster, even for large transactions.
- **[Enable Non-Blocking Behavior in the Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_non_blocking_enabled.htm&release=264.0.0&type=5)**  
    Enable non-blocking behavior so that configurator users can change multiple attribute and option values on a product asynchronously. The configuration page loads the changes without waiting for the constraint engine to process each setting individually. After processing is complete, the user can save the configuration.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70b0500d45240ee2f5573066cd919292eb2b4581250bfb93fd011af048b8ddfa
title: Customize the Abstraction Framework (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_abstraction_framework_80801.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_abstraction_framework_80801.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3df110e20d52685ff659beaf70ef3e632aab6d9884e04ae412d59598d0b12660
description: When you get started with your Multiplay Subscription Management org, the workflows are configured to use the abstraction framework by default. However, if you want to use the same workflows on a different product model, if you want to extend the product model, or if you want to modify the workflows or create new workflows that use the abstraction framework, then you will need to update or extend the abstraction framework.
products:
  - Communications
release: "264"
---
# Customize the Abstraction Framework (Managed Package)

When you get started with your Multiplay Subscription Management org, the workflows are configured to use the abstraction framework by default. However, if you want to use the same workflows on a different product model, if you want to extend the product model, or if you want to modify the workflows or create new workflows that use the abstraction framework, then you will need to update or extend the abstraction framework.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- To use the provided workflows with your own product model:
    
    - Ensure that the products, attributes, or fields for which you want to enter metadata already exist in your org. The Target name you enter in the custom metadata must match the attribute, product, or field name in your product model. Attributes must be related to the specified product.
    - Update the custom metadata to add or update your products, attributes, or fields. You can create new custom metadata records directly in your org, or you can enter the custom metadata records in a spreadsheet and then upload the data into your org using an upload tool. See [Use Custom Metadata to Represent Your Product Model](https://help.salesforce.com/s/articleView?id=ind.comms_t_use_custom_metadata_to_represent_your_product_model_81082.htm&release=264.0.0&type=5 "Using the abstraction framework requires you to accurately represent your product model by providing custom metadata in the format the framework expects. Here are a few examples of how a product and an attribute can be represented using custom metadata.") and [Update the Custom Metadata for Your Product Model](https://help.salesforce.com/s/articleView?id=ind.comms_t_update_the_custom_metadata_for_your_product_model_81382.htm&release=264.0.0&type=5 "To enable the abstraction framework to access your product model, the custom metadata corresponding to your product model must be made available in your org. You can make your custom metadata available in your org in various ways.").
    - Refresh the cache. Use the option to clear the API response for the abstraction framework.
- To extend the product model:
    
    - Create the required products, attributes, and fields in your org.
    - Enter the custom metadata for the new products, attributes, and fields. If you are making extensive updates, it might be easiest to enter the custom metadata for your current product model in a spreadsheet. You can then upload the data into your org using an upload tool.
    - Refresh the cache. Use the option to clear the metadata cache and API response for the abstraction framework.
    - If required, update the workflow components to support the new product model. This might be required if, for example, a workflow is expecting an attribute but in your product model the appropriate target would be a product. If you add new rows to the custom metadata table, you might need to update workflows that use an integration key to identify a target. In many cases, after updating the custom metadata to represent your product model, workflows can be used without making any changes in the core components.
    - For examples of extending the product model, see [Modify an Existing Product Attribute in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_an_existing_product_attribute_in_mobilesubscription_management_80850.htm&release=264.0.0&type=5 "Consider a scenario where you want to use most of the existing product model as it is, but you need to make a change in one of the product attributes. For example, let's say you want to change an attribute of the mobile services used in the Manage Features workflow.") and [Add an Attribute on an Existing Product in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_an_attribute_on_an_existing_product_in_mobilesubscription_management_80946.htm&release=264.0.0&type=5 "Consider a scenario where you want to use most of the existing product model as it is, but you need to add an attribute on one of the existing products. For example, let's say you want to add an attribute to the mobile services used in the Manage Features workflow.").
- To modify workflows or create new workflows that use the abstraction framework to interact with your product model:
    
    - Understand the abstraction framework [Abstraction Framework Methods and Patterns](https://help.salesforce.com/s/articleView?id=ind.comms_t_abstraction_framework_methods_and_patterns_81432.htm&release=264.0.0&type=5 "The abstraction framework is implemented using Integration Procedures and Apex classes. The Apex classes include several methods and patterns that are used to fetch data from a specified order, match the input expected to the input received from the workflow, and then update the data based on the input received from the workflow."), and [Options for the Abstraction Framework](https://help.salesforce.com/s/articleView?id=ind.comms_t_options_for_the_abstraction_framework_82992.htm&release=264.0.0&type=5 "The abstraction framework provides options that allow you to make changes in an order at a grandular and well defined level. For complex or deep product model hierachies, you can constrain the query to specific levels of the product model. For orders where a product can occur in multiple line items, you can specify a context ID to ensure that changes are made to the appropriate line item only.").
    - Make any changes to your product model, as required.
    - Ensure that the custom metadata for your product model is in place and up to date. If you modified the product model, the custom metadata must be updated to point to the updated products, attributes, or fields.
    - Create or modify the required core components.
    - Use the abstraction framework methods, run options, and options to get information about the target and post the required updates.

- **[Modify an Existing Product Attribute in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_an_existing_product_attribute_in_mobilesubscription_management_80850.htm&release=264.0.0&type=5)**  
    Consider a scenario where you want to use most of the existing product model as it is, but you need to make a change in one of the product attributes. For example, let's say you want to change an attribute of the mobile services used in the Manage Features workflow.
- **[Add an Attribute on an Existing Product in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_an_attribute_on_an_existing_product_in_mobilesubscription_management_80946.htm&release=264.0.0&type=5)**  
    Consider a scenario where you want to use most of the existing product model as it is, but you need to add an attribute on one of the existing products. For example, let's say you want to add an attribute to the mobile services used in the Manage Features workflow.
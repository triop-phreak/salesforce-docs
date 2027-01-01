---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cd9cbf10ad6075855cfe94e6c97f8d612cff45d8782fb3db720074d4b40e68f
title: Integrate Order Management with B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_storefront_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_storefront_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 887063ec68155dc37ed126dbf775122d686d50a3886b89c1f162d6b44c500d5b
description: Set up a connection between B2C Commerce and the Salesforce org where Order Management is configured. This connection lets Order Management receive orders from B2C Commerce.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Integrate Order Management with B2C Commerce

Set up a connection between B2C Commerce and the Salesforce org where Order Management is configured. This connection lets Order Management receive orders from B2C Commerce.

The provided integration imports order data from B2C Commerce and creates records in Salesforce, but doesn’t do any other processing. For example, if you import orders from another source, you’re responsible for checking for duplicate data.

If you don’t use Salesforce Omnichannel Inventory, you can integrate Order Management with multiple instances of B2C Commerce. However, if you use Omnichannel Inventory, Order Management, and B2C Commerce together, your Order Management org can integrate with only one instance of B2C Commerce.

The B2C Integration service user is an internal Salesforce user. If you set internal organization-wide sharing defaults for an object that needs to be accessible to the integration, set the defaults to Public Read/ Write access.

- **[Configure Field-Level Security](https://help.salesforce.com/s/articleView?id=commerce.om_impl_field_level_security.htm&release=264.0.0&type=5)**  
    Give the System Administrator profile permissions to access specific fields on order-related objects. These permissions allow users to access Order Management functionality.
- **[Configure Custom Field Permissions](https://help.salesforce.com/s/articleView?id=commerce.om_impl_custom_fields.htm&release=264.0.0&type=5)**  
    When you add a custom field to an object for use in Order Management, Order Management users need access to that custom field. Update each permission set that includes the custom field.
- **[Enable Admin Settings for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_admin_settings_b2ce.htm&release=264.0.0&type=5)**  
    Order Management requires specific admin settings.
- **[Connect B2C Commerce and Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_self_provision.htm&release=264.0.0&type=5)**  
    Set up a connection between B2C Commerce and the Salesforce org where Order Management is configured. This connection enables Order Management to receive orders from B2C Commerce and get product and pricing data for creating and updating orders.
- **[Update a B2C Permission Set After Adding a Custom Field](https://help.salesforce.com/s/articleView?id=commerce.om_impl_update_perms_for_cust_field.htm&release=264.0.0&type=5)**  
    The Order Management B2C Service permission set provides access to Salesforce records. When you add a custom field to a Salesforce object, update the permission set by adding read and edit access to the new field. You also must add edit access to the permission set that provides access for your Order Management users.
- **[Give Access to Person Accounts](https://help.salesforce.com/s/articleView?id=commerce.om_impl_verify_person_accts_b2ce.htm&release=264.0.0&type=5)**  
    If you’re using Person Accounts to represent shoppers, give access to the appropriate permission sets to access Person Accounts.
- **[Enable Order Management for B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_impl_enable_integration.htm&release=264.0.0&type=5)**  
    When you’re ready to send order data from B2C Commerce to Order Management, use Business Manager to enable the integration.
- **[Monitor Order Management Integration Rejections](https://help.salesforce.com/s/articleView?id=commerce.om_monitor_om_b2c_integration_rejections.htm&release=264.0.0&type=5)**  
    Detect and troubleshoot your Order Management integration failures by setting up a Log Center alert. When Order Management rejects an order after accepting it for asynchronous processing, B2C Commerce writes a warning entry to Log Center. Use these logs to monitor and troubleshoot order-integration failures.
- **[Create an API Client for Order Management (Optional)](https://help.salesforce.com/s/articleView?id=commerce.om_impl_api_client_b2ce.htm&release=264.0.0&type=5)**  
    To help troubleshoot and gather metrics, create a dedicated API client ID for your Order Management integration with B2C Commerce. The API client helps you identify actions associated with the client ID. You can also use an existing API client and share it with other functions.
- **[Use Matching Rules for Shopper Account Identification](https://help.salesforce.com/s/articleView?id=commerce.om_impl_config_shopper_acct.htm&release=264.0.0&type=5)**  
    Order Management identifies an existing shopper by matching the shopper’s name or email address to an existing Account, Contact, or Person Account record. However, you can configure Order Management to use your org’s duplicate and matching rules instead when looking for existing shoppers.
- **[Add a Sales Channel to Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_sales_channels.htm&release=264.0.0&type=5)**  
    Create Sales Channel records to represent the sales channels that provide orders to your org.
- **[State and Country Codes](https://help.salesforce.com/s/articleView?id=commerce.om_impl_store_country_codes.htm&release=264.0.0&type=5)**  
    The values that you use in your store order data must match in Order Management. The values that you can use depend on whether you enable state and country/territory picklists in Salesforce.
- **[Custom B2C Commerce Storefront Data Integration](https://help.salesforce.com/s/articleView?id=commerce.om_impl_int_custom_b2ce_data.htm&release=264.0.0&type=5)**  
    You can pass custom data on certain B2C Commerce objects to Order Management by adding custom attributes to objects in B2C Commerce and matching custom fields to the corresponding objects in Order Management. When an attribute ID and field name match, and the data types also match, the values are included in the created Order Management records. If you also create a matching field on the corresponding summary object, Order Management includes the custom data when it creates a summary record.
- **[Product Bundle Associations](https://help.salesforce.com/s/articleView?id=commerce.om_impl_prod_bundles.htm&release=264.0.0&type=5)**  
    Order Management doesn’t support custom attributes on B2C product options. To use product bundles, you can pass the information as custom data.
- **[Order Management Web Store Records for B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_impl_webstores.htm&release=264.0.0&type=5)**  
    Both the Even Exchange and the Order on Behalf Of flows require users to select a web store record that represents their B2C Commerce storefront. Order Management creates the required web store records for you. These system-generated web store records set the LocationType to Virtual. If you want to control the location or change other fields, you can create your own web store records.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")
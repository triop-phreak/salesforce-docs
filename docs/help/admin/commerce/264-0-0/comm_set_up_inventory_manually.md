---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0e171c73e1f4a3e1ca57be865f01abf5330380d6ab617e8f9bdb4621f4f4bc7
title: Manually Set Up Inventory for a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_set_up_inventory_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_inventory_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 748988c425f2853f1a76129439f9f32e06254eb5943c8cfe6cc25c83c29e7eea
description: You can manually configure Salesforce Omnichannel Inventory or a third-party inventory service if you don’t want to use the Commerce Setup Assistant.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Manually Set Up Inventory for a Commerce Store

You can manually configure Salesforce Omnichannel Inventory or a third-party inventory service if you don’t want to use the Commerce Setup Assistant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note To enable inventory, the Web Store Inventory Source field-level security permission for the Enabled field is required. You can configure settings and select a provider without this permission.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**, and click **Inventory**.
3. Enter general provider settings.
    
    - Location Source: Default location or location group for inventory reservations. Required.
    - Inventory Dimension: Fulfillment options.
        - On Hand: Inventory available, not counting Future Inventory or Quantity Reserved.
        - Available to Fulfill (ATF): Inventory that can be fulfilled now.
        - Available to Order (ATO): Inventory that can be ordered. Default option if no dimension is selected.
    - Reservation Duration (Seconds): Amount of time a reservation is held between 300 and 14,400 seconds. Required.
    - Inventory Cache Time To Live (Seconds): Amount of time inventory values are kept in the cache. When the time expires, the cache doesn’t return a value for the requested inventory key and a new inventory value is requested. Must be between 300 and 14,400 seconds. The default setting is 2400 seconds.
4. Click **Save**.
    
    Fields that aren’t required are filled with default values if left blank.
5. Configure Salesforce Omnichannel Inventory or create an extension point to connect your custom inventory provider. See [Get Started with Salesforce Commerce Extensions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/extensions.html).
6. To turn on inventory, click **Turn On**.

You can use AppExchange package to integrate a third-party service. If you prefer to integrate a third-party service without using AppExchange, see examples in GitHub.

- [Reference Implementations for B2B Commerce](https://github.com/forcedotcom/commerce-on-lightning/tree/main-2/examples/b2b/checkout/integrations)
- [Reference Implementations for D2C Commerce](https://github.com/forcedotcom/commerce-on-lightning/tree/main-2/examples/b2c/checkout/integrations)

For information about implementing Omnichannel Inventory, see [Salesforce Omnichannel Inventory Implementation Guides](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_implementation_guide.htm&type=5&language=en_US).

To set up an integration, see [B2B Commerce Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_dev_guide.htm).

#### See Also

- [Set Up Your B2B Store Inventory Using the Commerce Setup Assistant](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_inventory_with_csa.htm&release=264.0.0&type=5 "The Commerce Setup Assistant configures most of the settings required to use Omnichannel Inventory. Some manual steps are required to complete the implementation.")
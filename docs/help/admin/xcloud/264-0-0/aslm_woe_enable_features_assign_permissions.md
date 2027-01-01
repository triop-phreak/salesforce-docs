---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af2c311d4fcb3bccbe790a93fb00fce7f3e1e78081c82193896fde1887876107
title: Enable Features for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_enable_features_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_enable_features_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcf43627dc7e0ee37755c00aed9274c9cf6fbcd0e801b86d455fd854c492c432
description: Enable Asset Service Lifecycle Management, configure Quotes Settings, and turn on Field Service. Set up the necessary configurations for work types, products, and related entities.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Features for Work Order Estimation

Enable Asset Service Lifecycle Management, configure Quotes Settings, and turn on Field Service. Set up the necessary configurations for work types, products, and related entities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note

Enable Salesforce Pricing only if you have it in your org and if you want to use in Work Order Estimation.

Enable Price Waterfall and Price Waterfall Persistence if Salesforce Pricing is enabled in your org. For more information, see [Salesforce Pricing Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_salesforce_pricing.htm&type=5&language=en_US).

Enable Context Definitions if Salesforce Pricing is enabled in your org. For more information, see [Use Context Definitions](https://help.salesforce.com/s/articleView?id=ind.pricing_use_context_definitions.htm&type=5&language=en_US).

1. Turn on Enable Asset Service Lifecycle Management and add permissions.
    1. From Setup, in the Quick Find box, enter Asset Service Lifecycle Management Settings, and then select **Asset Service Lifecycle Management Settings**.
    2. Turn on **Enable Asset Service Lifecycle Management**.
2. Enable Quotes Settings.
    1. From Setup, in the Quick Find box, enter Quotes Settings, and then select **Quotes Settings**
    2. Select the **Enable Quotes** and the **Create Quotes Without a Related Opportunity** options, and then save your changes.
        
        The Page Layout Selection page appears.
    3. Select the **Opportunity Layout** and **Append to Users’ personal related list customization** options and then save your changes.
3. Enable Field Service.
    
    1. From Setup, in the Quick Find box, enter Field Service Settings, and then select **Field Service Settings**.
    2. Turn on **Field Service**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note
    
    Ensure that configurations for Work Types, Products, Price Books and Price Book Entries, Warranty Terms, Asset Warranties, Service Contracts, Contract Line Items, and Entitlements are set up. For more information, see [Understand Salesforce Field Service Configuration for Work Order Estimation](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_understand_field_service_configuration.htm&release=264.0.0&type=5 "Before configuring Salesforce Field Service for Work Order Estimation, ensure you understand key factors such as work types, product families, service contracts, and warranties. These factors play an important role in the setup and execution of work order estimation.").
    
    Verify that Accounts with associated Assets and Contacts that are essential for launching Work Order Estimation are available in your Org.
4. Install and set up Field Service Managed Package.
    
    This is required only if you are using the Book Service Appointment feature from the Work Order Estimation process.
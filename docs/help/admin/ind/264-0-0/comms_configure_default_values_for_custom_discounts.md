---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33bfabab96910930f79e1dab8b80b4f6051f8bfdea3cb64527a96ca7e107f387
title: Configure Default Values for Custom Discounts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_default_values_for_custom_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_default_values_for_custom_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e90300aa1a2a17326065b828bd1e636d74a3ae1e30467eda55778691ceaae9
description: When creating custom discounts, you can configure default values for the discount name and allocation type. This ensures that when the custom discount modal opens, the preset values are already filled in, making the process more efficient. Users can still edit these default values if needed.
products:
  - Communications
release: "264"
---
# Configure Default Values for Custom Discounts (Managed Package)

When creating custom discounts, you can configure default values for the discount name and allocation type. This ensures that when the custom discount modal opens, the preset values are already filled in, making the process more efficient. Users can still edit these default values if needed.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

_Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required._

1. From the App Launcher, find and select **Vlocity Cards**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. Set the Default Name.
    
    1. Locate the customDiscountDefaultName parameter.
    2. Enter the desired default name for the custom discount.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The name can include most special characters except square closing brackets. The maximum length for the name is 80 characters, and it supports other language characters as well.
4. Set the Default Allocation Type.
    
    1. Locate the customDiscountDefaultAllocation parameter.
    2. Enter one out of the supported allocation types, Account, Order, or Contract.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The values are case sensitive. Ensure you enter them exactly as shown.
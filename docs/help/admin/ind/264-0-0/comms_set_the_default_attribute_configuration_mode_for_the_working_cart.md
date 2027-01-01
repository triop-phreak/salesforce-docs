---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b8bb5799a9c650b792b16f1cf3f0023d34b562778202c7dd6ffbddbfb2e0d60
title: Set the Default Attribute Configuration Mode for the Working Cart (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_the_default_attribute_configuration_mode_for_the_working_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_the_default_attribute_configuration_mode_for_the_working_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df47b1fd37acf8defca63b850a0c68449259ed6b1d9dafce1964efa397c5ab13
description: When the Standard Cart API is enabled, configure a default attribute configuration mode for the working cart in ESM.
products:
  - Communications
release: "264"
---
# Set the Default Attribute Configuration Mode for the Working Cart (Managed Package)

When the Standard Cart API is enabled, configure a default attribute configuration mode for the working cart in ESM.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

_Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required._

1. From the App Launcher, find and select **Vlocity Cards**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. Change the defaultPricingMode layout session variable value as needed.
    1. OnDemand - It’s the default value. Use this for flexible pricing and validation.
    2. RealTime - Use this for validation with instant pricing.
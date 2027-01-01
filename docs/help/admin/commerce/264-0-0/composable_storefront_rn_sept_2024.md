---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62a2138707829473937c2289700f327eda30bb0a18402548ccd4aab28bd9aef8
title: September 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/composable_storefront_rn_sept_2024.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.composable_storefront_rn_sept_2024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6a761a2d25bdd5b8a9ff19e76b038e0eb1e7ca540df7289757a5be3c750f109
description: PWA Kit and Managed Runtime
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# September 2024

PWA Kit and Managed Runtime

**Managed Runtime**

**New Supported Regions**

Going even more global! To optimize performance by co-locating with backend instances in [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1&language=en_US) regions, you can now deploy your Managed Runtime environments to these [regions](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.html#supported-regions):

- sa-east-1 - South America (São Paulo)
- eu-central-2 - EU (Zurich)
- eu-south-1 - EU (Milan)
- ap-southeast-3 - Asia Pacific (Jakarta)
- me-central-1 - Middle East (United Arab Emirates)
- il-central-1 - Israel (Tel Aviv)

**Log Center Logs for ODS and SIG Instances**

Previously, you could view logs in Log Center for only production environments associated with primary instance group (PIG) instances. Now you can view logs for secondary instance group (SIG) and on-demand sandbox (ODS) instances. These new logs count towards [log volume limits](https://help.salesforce.com/s/articleView?id=cc.b2c_configuration_for_administrators.htm&type=5&language=en_US).
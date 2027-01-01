---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a9f95c8ed0599f89c1d0612710b2d23dd26b1edc66a2afb913eb15bb66402d3
title: Add Setting to CPQ Configuration Setup for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_setting_to_cpq_configuration_setup_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_setting_to_cpq_configuration_setup_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08b748bf966dd49ea9727dfc43c9042fb176fbbe5c45355bb5cac9d66a621f84
description: You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Setting to CPQ Configuration Setup for CME Winter '22

You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.

1. From Setup, in the Quick Find box, enter custom settings.
2. Click **Custom Settings**.
3. Find **CPQ Configuration Setup** and click **Manage** next to the name.
4. Click **New**.
5. Define the fields as follows:
    
    **Name—** SaveProductAttribMetadataCache
    
    **Setup Value** — True
6. Click **Save**.
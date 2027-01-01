---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c977f5d59b57fb9cbbe6c853805ac7148cbac42e76dfeac035ef7c9db4fa7abd
title: Add Setting to CPQ Configuration Setup for CME Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_setting_to_cpq_configuration_setup_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_setting_to_cpq_configuration_setup_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d66311afe152abcc6e5fab2b7c07e895882549168820b1d2b71c7b94b23cab4
description: You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Setting to CPQ Configuration Setup for CME Summer '22

You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.

1. From Setup, in the Quick Find box, enter custom settings.
2. Click **Custom Settings**.
3. Find **CPQ Configuration Setup** and click **Manage** next to the name.
4. Click **New**.
5. Define the fields as follows:
    
    **Name—** SaveProductAttribMetadataCache
    
    **Setup Value** — True
6. Click **Save**.
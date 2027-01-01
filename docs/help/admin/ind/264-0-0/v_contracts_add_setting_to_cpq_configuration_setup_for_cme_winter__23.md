---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db50ea3803b4ddf76daffe9d91b55bae6d0f7a211c3f1d0cc53a8efc59afff33
title: Add Setting to CPQ Configuration Setup for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_setting_to_cpq_configuration_setup_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_setting_to_cpq_configuration_setup_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 278d778841fc69cacb1868949e2a8b1942544a873d25589761c41158fa9c0e8e
description: You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Setting to CPQ Configuration Setup for CME Winter '23 and Later Releases

You must add the custom setting SaveProductAttribMetadataCache to the CPQ configuration and set the value to true.

1. From Setup, in the Quick Find box, enter custom settings.
2. Click **Custom Settings**.
3. Find **CPQ Configuration Setup** and click **Manage** next to the name.
4. Click **New**.
5. Define the fields as follows:
    
    **Name—** SaveProductAttribMetadataCache
    
    **Setup Value** — True
6. Click **Save**.
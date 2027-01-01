---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a20c74836a22174b3b578511e6e8af46a2ce4f17e88f5d4f4fbbc4aab060289
title: "OM Plus only: Set appropriate DataRaptor bundles and DataRaptor map items to be synced"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_om_plus_only__set_appropriate_dataraptor_bundles_and_dataraptor_map_items_to_be_synced.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_om_plus_only__set_appropriate_dataraptor_bundles_and_dataraptor_map_items_to_be_synced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d068a39fa1cbb27e800578ff5b10f39de2164726d0336606f26cb1bd10388d8
description: Beginning with the Spring '21 release, there's a change in the way that DataRaptors are synced to OM Plus.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Plus only: Set appropriate DataRaptor bundles and DataRaptor map items to be synced

Beginning with the Spring '21 release, there's a change in the way that DataRaptors are synced to OM Plus.

To set a DataRaptor to sync between Salesforce and OM Plus, check the **OMplus Enabled** checkbox for that DataRaptor. Or, if you're not sure which ones need to be synced, then you can run a script that makes the following change. For more information on both of these methods, see [Order Management Plus Only: Set Dataraptors to be Synced to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plus_onlyset_dataraptors_to_be_synced_to_om_plus_239744.htm&release=264.0.0&type=5 "When you create a new DataRaptor bundle, it's automatically set to be synced from Salesforce to OM Plus. You change that setting by clearing the OMplus Enabled box. If you're not sure which ones need to be synced, then you can run a script to sync them all.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2da627090892740755780f778bb7436a78845e6fe11ed799ba3f104f49726686
title: Enabling the Party Model Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enabling_the_party_model_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enabling_the_party_model_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17d0d9c654ec1604900cabdf0380f2ff954c96adc3b3b2882268fa69841db21b
description: The Party.EnablePartyModel trigger controls party creation and plays a role in creating communities. This trigger is not enabled by default. If you plan to use the party relationship and the relationship graph features, you must enable the Party.EnablePartyModel trigger when you install or upgrade ​Salesforce Industries Communications, Media, and Energy.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enabling the Party Model Trigger

The Party.EnablePartyModel trigger controls party creation and plays a role in creating communities. This trigger is not enabled by default. If you plan to use the party relationship and the relationship graph features, you must enable the Party.EnablePartyModel trigger when you install or upgrade ​Salesforce Industries Communications, Media, and Energy.

Enabling the party model will increase the storage requirements in your org. In general terms, an additional party record will be generated for each account, contact, and Vlocity household record stored.

To enable the party model trigger:

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to Trigger Setup, click **Manage**.
4. On the **Trigger Setup** page, next to **Party.EnablePartyModel**, click Edit.
5. Ensure the **Trigger On** checkbox is selected. If it is not, click **Edit**. Select **Trigger On** and click **Save**.
    
    ![The Party.EnablePartyModel trigger setup with Trigger On checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_triggersetupedit_partyenable.jpg)
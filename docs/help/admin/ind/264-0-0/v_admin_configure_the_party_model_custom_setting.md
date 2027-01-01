---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0e3d2612569378e487fafbb9019cc014aaaf9874c84e717844dc4ff0a123f14
title: Configure the Party Model Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_configure_the_party_model_custom_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_configure_the_party_model_custom_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed6ecfd2d357bed6d531fa84b78eb2943cda424bf552cae671dfce757813535c
description: The relationship graph requires system administrators to manually set a custom setting to specify whether Party model​Salesforce Industries Communications, Media, and Energy Party Model records are created.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Party Model Custom Setting

The relationship graph requires system administrators to manually set a custom setting to specify whether Party model​Salesforce Industries Communications, Media, and Energy Party Model records are created.

To create the custom setting and enable or disable it:

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to Trigger Setup click **Manage**.
4. Click **New**.
5. Enter the following information:
    
    - The **Name** is Party.EnablePartyModel.
    - Set one of the following settings:
        
        **Trigger On** = checked means party records are created.
        
        **Trigger Off** = not checked means party records are not created.
    
    To rebuild Party Model records, use the Vlocity administration tools. See Rebuild the Relationship Graph Party RecordsRebuild the Relationship Graph Party Records.
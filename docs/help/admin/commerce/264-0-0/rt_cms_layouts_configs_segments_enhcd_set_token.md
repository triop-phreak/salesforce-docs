---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2d436460baec7662cb552730931073679d2ec4dc01942128f682c2ae8a22f69
title: Set an App Config Token using the Enhanced Method for App Config Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_segments_enhcd_set_token.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_segments_enhcd_set_token.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc0996edd40b4eba485c33b4cc34e0fe7a16833b9504e1e455585075b3970423
description: Configure your POS application by setting a unique token to access specific configurations.
products:
  - Commerce
release: "264"
---
# Set an App Config Token using the Enhanced Method for App Config Segment

Configure your POS application by setting a unique token to access specific configurations.

Tokens are used to retrieve specific configurations within the POS application. Tokens may consist of numbers, letters, and special characters, as long as they do not exceed 16 characters.

To set an app config's token:

1. Under an app config, click the pencil icon to edit.
2. Enter a token and save your changes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)
    
    Important For Dev environments, the token must start with "psdev". For example, "psdev1010."
    
    You can edit an app configs name here.
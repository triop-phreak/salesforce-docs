---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1bc7605edf83b79707810c79f13eca51172d0ba44d4c280629e454c189e1c65
title: Supported MobileConnect Messaging Functionality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_supported_mobileconnect_messaging_functionality.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_supported_mobileconnect_messaging_functionality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23c6b53b0d788056d016e73a03fc0d3348d5441d0db7ba8df2705e4adb64de55
description: Tokenized Sending supports the following MobileConnect functionality , such as file-based imports, stops and unsubscribes, send to all lists, and a mobile list.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Supported MobileConnect Messaging Functionality

Tokenized Sending supports the following MobileConnect functionality , such as file-based imports, stops and unsubscribes, send to all lists, and a mobile list.

- File-based imports
- Stops and unsubscribe
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Provide the Get Token API.
- Send to All Contacts list
- Send to Mobile List
- Pass mobile numbers from mobile-originated messages to your system
- Triggered Sends using the MessageContact SMS API - use the legitimate country code in front of the mobile token
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Provide the Get Token API.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note There is limited support for Tokenized Sending with SMS because the first digit of the token format must be the correct country code. The rest of the value is the token.
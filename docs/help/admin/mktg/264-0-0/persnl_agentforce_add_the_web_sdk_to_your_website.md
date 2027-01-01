---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e5605e20c8293956dd960d2300387a628abe1a3974041381facfb98d705c884
title: Add the Web SDK to Your Website
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_add_the_web_sdk_to_your_website.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_add_the_web_sdk_to_your_website.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba87e4c4ad20c66590685f0c11fa55e24dc8bf1eedb972958d9af3e1137e7149
description: To power intelligent agent conversations with real-time customer context, add the connector script to your web pages. This setup connects Data 360 behavioral tracking, session storage, and the Adaptive Web Agent Component (AWAC) using your specific deployment configuration.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Add the Web SDK to Your Website

To power intelligent agent conversations with real-time customer context, add the connector script to your web pages. This setup connects Data 360 behavioral tracking, session storage, and the Adaptive Web Agent Component (AWAC) using your specific deployment configuration.

1. Add the Web SDK script.
    1. From Setup, go to your web connector definition, and then locate your unique CDN script URL at the bottom.
    2. Add this script URL to the `<head>` tag of your web pages.
2. Initialize the Web SDK.
    
    Initialize the SDK by calling `SalesforceInteractions.init()`. During development, we recommend setting the logging level to 4 (Debug).
    
    ```
    <head>
        <script src="https://cdn.c360a.salesforce.com/beacon/c360a/YOUR_CONNECTOR_ID/scripts/c360a.min.js"></script>
    
        <script>
            // Initialize the SDK
            SalesforceInteractions.init(); 
            
            // Set logging level for debugging (remove in production)
            SalesforceInteractions.setLoggingLevel(4); 
        </script>
    </head>
    ```

When you load your website, the Adaptive Web Agent Component loads on the page.

#### See Also

- [_Developers:_ Initialization](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-initialization.html)
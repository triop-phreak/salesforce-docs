---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 173902e1130ba68a30cf3a6d927e0f0646e45a19128be500f735c750574f237d
title: Considerations for Apple Safari
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/getstart_browser_considerations_safari.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_safari.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0ce8828f079b3d2a9cb5aba65d916352bfb44cf05259c2a1de98b8ee9fb04b7
description: Salesforce supports the latest stable version of Apple Safari. Apply all Apple software updates.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Apple Safari

Salesforce supports the latest stable version of Apple Safari. Apply all Apple software updates.

If you use the Tab key to navigate, the tab order can be different when tabbing forward versus tabbing backward, and some UI elements can’t be focused. To ensure the tab order is consistent, and that each element can be focused, turn on **Press Tab to highlight each item on a webpage** in your browser settings.

To protect user privacy, Apple Safari version 13.1 changed the default settings to block cookies in cross-domain iframes. The Prevent Cross-Site Tracking privacy setting is enabled by default. Visualforce pages embedded within page layouts and some pages in Setup rely on cross-domain cookies to work properly in Lightning Experience, so these pages aren’t displaying correctly. If you encounter issues with one of these Setup pages, click the link to reload the page in Salesforce Classic.

![Message containing link to reload page in Classic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/embedded_classic_page_message.png)

To display content for Visualforce pages, follow the steps in the [Cannot Load Images and Other Content When Using Safari](https://help.salesforce.com/articleView?id=000353584&type=1&mode=1&language=en_US) knowledge article to change your org’s metadata.

You can also turn off these Safari settings.

- Block All Cookies
- Prevent Cross-Site Tracking
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_warning.png)
    
    Warning Salesforce isn’t responsible for any sharing of data based on this change from default settings.
- Private Browsing
- Block Pop-ups

Pop-up blocking can prevent some pages from opening in a new tab.
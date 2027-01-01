---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c3853a630e5cf2278bec57f750e63602752d2b049c272ea0f756d77acb87c0a
title: Create a Bookmarklet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_wpm_access_create_bookmarklet.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_access_create_bookmarklet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6db1c93581608f8943d091a40da26e1a505796a1e064dee92e4aa797e4da421d
description: To activate Web Personalization Manager on your website without manually adding the string to the URL each time, you can create a browser bookmarklet in Google Chrome.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Bookmarklet

To activate Web Personalization Manager on your website without manually adding the string to the URL each time, you can create a browser bookmarklet in Google Chrome.

1. Open Google Chrome.
2. Click the vertical ellipsis (menu) in the top-right corner of the page.
3. Select **Bookmarks and Lists**, and then click **Bookmark Manager**.
4. Click the vertical ellipsis menu (more options) in the top-right of the Bookmarks page, and select **Add new bookmark**.
5. Name your bookmarklet.
6. Copy and paste the following JavaScript code in the URL field:
    
    `javascript:SalesforceInteractions.Personalization.launchWpm()`

After creating the bookmarklet, you can drag it to the Bookmarks menu bar and click it to open the Web Personalization Manager on your website.

#### See Also

- [Access Web Personalization Manager](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_access_web_personalization_manager.htm&release=264.0.0&type=5 "Open Web Personalization Manager directly from your website's record page in Data Cloud Setup. If you prefer, you can also open it by adding a query string to your website URL.")
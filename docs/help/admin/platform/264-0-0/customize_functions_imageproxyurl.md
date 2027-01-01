---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 042773d711512a6c6a5ab3c171d95044a43237d5ebbfa25ea0975b813599c7f0
title: IMAGEPROXYURL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_imageproxyurl.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_imageproxyurl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aba5ae52449299d08e9a543bfbad067812560ecc3ccd3c0555d1b776ceb8a43
description: Securely retrieves external images and prevents unauthorized requests for user credentials.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# IMAGEPROXYURL

Securely retrieves external images and prevents unauthorized requests for user credentials.

## Use

`<apex:image value="{!IMAGEPROXYURL("http://exampledomain.com/pic.png")}"/>` and replace http://exampledomain.com/pic.png with your image.

## Tips

- Use IMAGEPROXYURL for all images hosted on servers you don’t control.
- The rendered image URL can change at any time. Don’t copy and paste it anywhere.
- Don’t use the rendered image URL outside of Salesforce.

![Function Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Function Example

```
<apex:image id="salesforce-twitter" 
value="{!IMAGEPROXYURL("https://pbs.twimg.com/profile_images/1014182734606897153/JfveQU3Z_400x400.jpg")}" 
   alt="Salesforce on Twitter" />
```

This IMAGEPROXYURL function retrieves and displays an image from Twitter’s image host, an external source. This function loads the Salesforce Twitter profile image over HTTPS. This function also prevents the image from making unauthorized requests for user credentials.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb80bdfd95297fef7a500c7f94ed3802d6996581fed087a46734d1b3986f752e
title: iOS Universal Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_ios_universal_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_ios_universal_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2cd327bb7040f7f67ab92f9429a57c01f8e8b3e5e8012fbe099f5749e208ae1
description: The iOS Universal Link feature allows links in Email Studio messages to open directly into previously installed apps on iOS devices. This process is also known as deep linking into an app. By default, links embedded in an email message open in a browser window. After implementing this feature, you can specify the app and location to open on iOS devices.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# iOS Universal Link

The iOS Universal Link feature allows links in Email Studio messages to open directly into previously installed apps on iOS devices. This process is also known as deep linking into an app. By default, links embedded in an email message open in a browser window. After implementing this feature, you can specify the app and location to open on iOS devices.

To use iOS Universal Link, implement a Sender Authentication Package with an SSL certificate for click domain in your account and modify your iOS app to accept the links that open the correct location and track clicks.

If you use a third party for deep-linking, you can be required to host your own DNS to implement DNS records for the third-party integration. Refer to your deep-link vendor's integration documentation for details. For a new SAP setup, choose the self-hosting DNS option. For an existing SAP setup with a delegated domain or subdomain, take over hosting DNS for that domain. If Marketing Cloud Engagement purchased the domain, take over ownership of the domain, and then host DNS. To initiate this process, log a case with support to request:

- Domain ownership transfer + zone file to host DNS: Request an authorization code for the transfer of the domain to your registrar and to have a zone file generated with the existing DNS records that you must implement.
- To host DNS only: Request a copy of the zone file generated with all the DNS records that you must implement.

You can’t configure DNS for third-party iOS Universal Linking or Deep Linking solutions. If you aren’t sure whether your domain is delegated or owned by Engagement, contact Salesforce Customer Support.

## Workflow

An iOS app designed to work with the iOS Universal Link feature caches an association file containing links that redirect to specific apps. After a recipient clicks a link in an email message, the iOS Mail app contacts the specified click server, which directs the Mail app to open either a browser window or an iOS app location, depending on your specified location. Other iOS-based mail apps perform different behaviors, depending on the configuration of that app. For example, the Gmail app opens links first in a Gmail-based view regardless of settings. Gmail then provides an Open in Browser option.

This example displays a sample link for a user with the click.example.com click domain in an email message:

```html
https://click.example.com/qs=hxdwbvpwueDMUFuWaNEhguEVdMLWCPTsutky0fdC
```

When a recipient clicks that link, iOS gives your app an NSUserActivity object with the webpageURL property containing the proper URL. The app communicates with the click server via an HTTP GET request to get the appropriate 302 URL redirection to open either a browser window or app URL.

- **[Using iOS Universal Links in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_implement_ios_universal_link.htm&release=264.0.0&type=5)**  
    The iOS universal link feature configures whether links in your Email Studio messages open in a previously installed iOS app or in a browser.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82eaab9550570c26e513fa581960c8e5b28c222c7c9d57234a7d95a0df719640
title: Multi-User Support in Mobile SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb030d6ec4444db895736ac26ef8db4e12a620c3ac47287bacc919aeeefe906d
products:
  - Mobile App
---
# Multi-User Support in Mobile SDK

If you need to enable simultaneous logins for multiple users, Mobile SDK provides a basic implementation and APIs for user switching.

Mobile SDK provides a default dialog box that lets the user select from authenticated accounts. Your app implements some means of launching the dialog box and calls the APIs that initiate the user switching workflow.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f22c1bbda373b2d039f20c7b2ccc60a0b838baa9c3927349db14ce93a246e3a
title: List Detective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_list_detective.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_list_detective.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c3885d68c6d0e2dd98e5cf207a895264fdf23a3e710cf0ac8a3b6a02296895f
description: List Detective is a tool that maintains information on email addresses and domains that could cause deliverability problems for your email sends. This includes email addresses that are known spam traps (inactive addresses used by domains to identify spammers) and domains that no longer provide email services.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# List Detective

List Detective is a tool that maintains information on email addresses and domains that could cause deliverability problems for your email sends. This includes email addresses that are known spam traps (inactive addresses used by domains to identify spammers) and domains that no longer provide email services.

List Detective automatically runs to help maintain deliverability for all clients. This app checks the following activities against List Detective and prevents the activity from executing if it includes problematic email addresses or domains:

- Import a subscriber list
- Send to a data extension
- Send a triggered email
- Web Collect
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Configure your Web Collect supporting page to display a friendly error description corresponding to error code 4.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note You can customize the List Detective settings for your account to exclude addresses or domains that you believe are active subscribers who have opted in to receive your communications. When a customize list detective is enabled and a rule is implemented that would exclude subscribers, existing subscribers in the All Subscribers list aren’t excluded from sends. Unsubscribe subscribers from the All Subscribers list before sending messages. Contact your account representative to request this customization.
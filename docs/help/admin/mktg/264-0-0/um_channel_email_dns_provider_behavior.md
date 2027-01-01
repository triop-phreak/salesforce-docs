---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e4543644ecb576a7acc8e39f3f71c4ccd197d1eead14950aabb835d9a869b41
title: DNS Provider Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_dns_provider_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_dns_provider_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d392298d6dc6aa324c77d72ae696ff619a0a15b835dae772b7fa28bbedb60c
description: DNS providers differ in how they handle domain naming conventions. Understanding these differences helps prevent configuration errors.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# DNS Provider Behavior

DNS providers differ in how they handle domain naming conventions. Understanding these differences helps prevent configuration errors.

- **DNS providers with guided experience** automatically append your root domain to the CNAME Name field. When you paste the CNAME Name, the provider may show a warning or automatically remove your root domain from the input field. Confirm that the final saved record matches the full CNAME Name provided by Unified Messaging.
- **Providers with ‌verified experiences** require you to enter the full name for the CNAME record but validate it to prevent conflicts. You must enter the complete CNAME Name as provided, including all subdomains and the root domain.
- **WYSIWYG (What You See Is What You Get)** Experience providers allow any structurally correct DNS entries. Copy and paste the full CNAME Name and Value exactly as they appear in Unified Messaging.

#### See Also

- [Knowledge Article: Marketing Cloud Next Email Authenticated Domains Setup and DNS Tips](https://help.salesforce.com/s/articleView?id=001533984&type=1&language=en_US)
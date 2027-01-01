---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed5c02d269cd4d53dace831603517c9b684ca1922d45bd3013a5b5420266d387
title: Manage Custom Domains More Easily by Using a Stable Target Host Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_update_target_host_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_update_target_host_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7a37d3ca5404bd62eb654270d1ddeda79652f1ca545967cda1614fc2c86fcad
description: If you use a third-party proxy or CDN service and your org uses Salesforce Edge Network, work with your third-party provider to update the domain's target host name to your org's My Domain login URL.
products:
  - Cross Cloud
release: "264"
---
# Manage Custom Domains More Easily by Using a Stable Target Host Name

If you use a third-party proxy or CDN service and your org uses Salesforce Edge Network, work with your third-party provider to update the domain's target host name to your org's My Domain login URL.

**Where:** This change applies to Salesforce Sites and [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, and Unlimited editions. This change applies only to custom domains with the domain configuration "Use a third-party service or CDN to serve the domain."

#### See Also

- [Simplify Custom Domain Management with a Stable Target Host Name](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_update_target_host_name.htm&release=264.0.0&type=5 "If a third party serves your custom domain and your org uses Salesforce Edge Network, reduce your effort and the risk of downtime during Salesforce maintenance. Work with your third-party provider to update the domain’s target host name to your org’s My Domain login URL, which continues to work when your Salesforce instance changes. The current target host name works until your instance name or Hyperforce cell changes. We recommend that you update the target host name before your next org migration.")
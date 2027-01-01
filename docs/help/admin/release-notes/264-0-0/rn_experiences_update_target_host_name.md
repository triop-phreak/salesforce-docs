---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11c2b0b6849503dba82d5d9ad43e4b54acf095bcb10f6414eced1f99c938abea
title: Simplify Custom Domain Management with a Stable Target Host Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_experiences_update_target_host_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_update_target_host_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73be785e594f0504143851c9f5e6cf3399bd6a4b2b98e5f26625d488ac8c87fd
description: If a third party serves your custom domain and your org uses Salesforce Edge Network, reduce your effort and the risk of downtime during Salesforce maintenance. Work with your third-party provider to update the domain’s target host name to your org’s My Domain login URL, which continues to work when your Salesforce instance changes. The current target host name works until your instance name or Hyperforce cell changes. We recommend that you update the target host name before your next org migration.
products:
  - Cross Cloud
release: "264"
---
# Simplify Custom Domain Management with a Stable Target Host Name

If a third party serves your custom domain and your org uses Salesforce Edge Network, reduce your effort and the risk of downtime during Salesforce maintenance. Work with your third-party provider to update the domain’s target host name to your org’s My Domain login URL, which continues to work when your Salesforce instance changes. The current target host name works until your instance name or Hyperforce cell changes. We recommend that you update the target host name before your next org migration.

**Where:** This change applies to Salesforce Sites and [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, and Unlimited editions. This change applies only to custom domains with the domain configuration “Use a third-party service or CDN to serve the domain.”

**Why:** Custom domains serve your Digital Experiences or Salesforce Sites on a domain that you own, such as https://www.example.com. When a third-party service or content delivery network (CDN) serves your custom domain, the target host name routes your domain traffic to your Salesforce org. If that host name changes, your custom domain stops working until your third party updates the domain configuration to match.

Until you update your target host name to your My Domain URL, that host name contains your Salesforce instance or Hyperforce cell, which can change during an org migration. My Domain login URLs continue to work when those values change.

For this change, a backend process publishes a Salesforce Edge Network configuration. That process appears in the Setup Audit Trail as `Publish Edge For Byo Cdn Releasable Action`.

**How:** To get the target host name for your custom domain, in Setup, find and select **Domains**. Then click the name of your domain.

Work with your third-party provider to update the domain’s target host name to the value in the Target Host Name field.

#### See Also

- [_Salesforce Help_: Prerequisites for a Custom Domain That Uses a Third-Party Service or CDN](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_enable_https.htm&language=en_US)
- [_Salesforce Help_: View Your Custom Domain Details](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_view.htm&language=en_US)
- [_Salesforce Help_: Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&language=en_US)
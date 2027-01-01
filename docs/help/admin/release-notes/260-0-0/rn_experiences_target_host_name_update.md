---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7adf43a53da23bab2ebfdeb9e520fec5a05f53448501a856c40a4974da963f7
title: Simplify Custom Domain Management with a Stable Target Host Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_experiences_target_host_name_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_target_host_name_update.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3ef31953edc38b4cf587fb1e63eb0db68be186e3d9867e54c1e1eb1af192f66
description: If a third party serves your custom domain and your org uses Salesforce Edge Network, reduce your effort and the risk of downtime during Salesforce maintenance. Work with your third-party provider to update the domain’s target host name to your org’s My Domain login URL, which continues to work when your Salesforce instance changes. The current target host name works until your instance name or Hyperforce cell changes. We recommend that you update the target host name before your next org migration.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Simplify Custom Domain Management with a Stable Target Host Name

If a third party serves your custom domain and your org uses Salesforce Edge Network, reduce your effort and the risk of downtime during Salesforce maintenance. Work with your third-party provider to update the domain’s target host name to your org’s My Domain login URL, which continues to work when your Salesforce instance changes. The current target host name works until your instance name or Hyperforce cell changes. We recommend that you update the target host name before your next org migration.

**Where:** This change applies to Salesforce Sites and [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, and Unlimited editions. This change applies only to custom domains with the domain configuration “Use a third-party service or CDN to serve the domain.”

**Why:** Custom domains serve your Digital Experiences or Salesforce Sites on a domain that you own, such as https://www.example.com. When a third-party service or content delivery network (CDN) serves your custom domain, the target host name routes your domain traffic to your Salesforce org. If that host name changes, your custom domain stops working until your third party updates the domain configuration to match.

Until you update your target host name to your My Domain URL, that host name contains your Salesforce instance or Hyperforce cell, which can change during an org migration. My Domain login URLs continue to work when those values change.

For this change, a backend process publishes a Salesforce Edge Network configuration. That process appears in the Setup Audit Trail as `Publish Edge For Byo Cdn Releasable Action`.

**How:** To get the target host name for your custom domain, in Setup, find and select **Domains**. Then click the name of your domain.

![The Target Host Name field on the Domain Details page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/experience_cloud/custom_domain_target_hostname.png)

Work with your third-party provider to update the domain’s target host name to the value in the Target Host Name field.

#### See Also

- [_Salesforce Help_: Prerequisites for a Custom Domain That Uses a Third-Party Service or CDN](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_enable_https.htm&type=5&language=en_US)
- [_Salesforce Help_: View Your Custom Domain Details](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_view.htm&type=5&language=en_US)
- [_Salesforce Help_: Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&type=5&language=en_US)
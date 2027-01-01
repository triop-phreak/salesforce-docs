---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 597783e2defe3a2f58ffd5ea32b270da391283f8693ea699a1505dba71287bd8
title: Improve SEO with Host Header Override Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_host_header_override_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_host_header_override_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de9a782328013e86609578d4bbd7d7376c1b53569c1b5b56d43447499c9a1119
description: Support a single hostname across multiple realms by creating a Host Header Override Rule for sites that use an external content delivery network (CDN). This rule replaces unique hostnames with a common hostname to maintain the single-hostname setup. Maintaining a single hostname improves SEO for your site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Improve SEO with Host Header Override Rules

Support a single hostname across multiple realms by creating a Host Header Override Rule for sites that use an external content delivery network (CDN). This rule replaces unique hostnames with a common hostname to maintain the single-hostname setup. Maintaining a single hostname improves SEO for your site.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, go to **Administration** | **Sites** | **Embedded CDN Settings**. On the Host Header Override Rules tab, create your rule. Then modify your external CDN to route traffic to the proxy zones for each locale.

![Host Header Override Rules in Business Manager.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/25_10/b2c_rn_25_10_override_rules.png)

#### See Also

- [_Salesforce Help_: Configure the Embedded CDN](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_the_embedded_cdn.htm&language=en_US)
- [_Salesforce Help_: Configure an External CDN or Third-Party Proxy](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_an_external_cdn.htm&language=en_US)
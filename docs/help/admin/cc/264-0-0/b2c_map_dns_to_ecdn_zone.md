---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 849d2ec5a250caf94b57bbc41f13cbeee6dc00c3f4d97395e8a05d54f4a2c7d2
title: Map DNS to an eCDN Zone for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_map_dns_to_ecdn_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_map_dns_to_ecdn_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1274f848497c199265f84bb90e800136366978e1b4d560e7e1ae9f9068d0f69d
description: After a hostname is active, map DNS at your provider so that the hostname's traffic routes to its embedded CDN (eCDN) zone. Use this procedure whenever you add or update a certificate for a zone.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Map DNS to an eCDN Zone for B2C Commerce

After a hostname is active, map DNS at your provider so that the hostname's traffic routes to its embedded CDN (eCDN) zone. Use this procedure whenever you add or update a certificate for a zone.

Complete this procedure after the hostname is active and its certificate is validated. For the mapping rules and validation methods, see [DNS Mapping for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_dns_mapping_for_ecdn_zones.htm&release=264.0.0&type=5 "To route a hostname's traffic through its embedded CDN (eCDN) zone, map DNS from your provider to the zone and validate the zone's SSL certificate. Understand the mapping rules, validation methods, and certificate limits before you add or update a certificate.").

When the hostname is active, create a CNAME record that points traffic, by SSL for SaaS V2, to the new zone.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. Find the hostname that you want to map, and copy its CNAME value.
4. Log in to your DNS provider account.
    
    These steps use Cloudflare as an example DNS provider. If you use a different provider, the labels and options can differ.
5. Search for your zone and select it from the list.
6. On the DNS tab, locate the hostname that you want to map.
7. Replace all text after "is an alias of" with the DNS CNAME from Business Manager in step 2.
    
    Point the CNAME directly to the eCDN zone hostname. Don't point it to `dx.commercecloud.salesforce.com`.
8. In the hostname's row, set **Proxy status** to **DNS only** (gray cloud).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you already have the same root domain with your DNS provider in a separate account, point the DNS to the new zone and not the standard or root zone. This proves intent that you want traffic to come to the new zone rather than the standard or root zone.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b72f5d969daf01e1403b179137a34b3b24a0a0bf1f4bc0ca127a23e1ab2c772
title: Update Authoritative DNS for an eCDN Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_update_auth_dns.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_update_auth_dns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46133135d68b4835f99d1d1e3076e456462b43d7aa27dbe020a4823c59f12181
description: Point your B2C Commerce storefront's DNS records at your embedded CDN (eCDN) zone. Get the DNS CNAME record value from the getZonesInfo name property or from Business Manager, and then update the record with your authoritative DNS provider.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update Authoritative DNS for an eCDN Zone

Point your B2C Commerce storefront's DNS records at your embedded CDN (eCDN) zone. Get the DNS CNAME record value from the `getZonesInfo` name property or from Business Manager, and then update the record with your authoritative DNS provider.

Complete this task after you upload or create a certificate for your zone and your hostname status is **Active**. If you're migrating a legacy zone to a proxy zone, see [Update Authoritative DNS](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_update_auth_dns.htm&release=264.0.0&type=5 "After you migrate a B2C Commerce legacy zone to a proxy zone, point your storefront's DNS records at the new proxy zone. Get the DNS CNAME record value from the getZonesInfo name property or from Business Manager, and then update the record with your authoritative DNS provider.") instead.

Update the record with whichever provider hosts your authoritative DNS. The steps below use the Cloudflare dashboard as the example; the exact labels differ by provider.

1. Log in to your DNS provider account. This example uses Cloudflare.
2. Search for your zone and select it from the list.
3. On the **DNS** tab, locate the hostname that you want to map.
4. Replace all text after "is an alias of" with the DNS CNAME from Business Manager.
5. In the **Status** column, click the cloud until it shows a gray cloud with the tooltip "DNS Only."
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note In Cloudflare, a gray cloud means DNS-only (no proxying). This step shows one of several possibilities. Your experience depends on your DNS provider.
6. Look up the public hostname, including any stacked third-party CDN, and confirm that the CNAME matches the zone target in Business Manager.

If the same root domain is hosted with your DNS provider in a different account, point that DNS at the new zone as well. The root domain (also called the apex domain) is the domain without a subdomain, such as `merchantsite.com` rather than `www.merchantsite.com`. Pointing it at the new zone directs traffic to the new zone instead of the standard (root) zone.
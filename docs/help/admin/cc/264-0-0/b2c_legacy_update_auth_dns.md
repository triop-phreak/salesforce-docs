---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b19dea0f88bc02c382969c1f281e0826bf99c6ae99db5b56ac6181ad39519f3
title: Update Authoritative DNS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_legacy_update_auth_dns.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_update_auth_dns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8775aa49ef344e9ad5f075ea83ae1d0aac7fa287772282c35b842844112b13a
description: After you migrate a B2C Commerce legacy zone to a proxy zone, point your storefront's DNS records at the new proxy zone. Get the DNS CNAME record value from the getZonesInfo name property or from Business Manager, and then update the record with your authoritative DNS provider.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Update Authoritative DNS

After you migrate a B2C Commerce legacy zone to a proxy zone, point your storefront's DNS records at the new proxy zone. Get the DNS CNAME record value from the `getZonesInfo` name property or from Business Manager, and then update the record with your authoritative DNS provider.

Confirm that your hostname status is **Active**.

This task is part of the proxy zone migration sequence. See [Legacy Zones and Proxy Zone Migration](https://help.salesforce.com/s/articleView?id=cc.b2c_migrating_proxy_zones.htm&release=264.0.0&type=5 "Migrate legacy zones to proxy zones by using B2C Commerce Business Manager or the CDN-API. Proxy zones give you standard eCDN configuration and the latest security features, and they prevent common hierarchy-assignment issues.").

Update the record with whichever provider hosts your authoritative DNS. The steps below use the Cloudflare dashboard as the example; the exact labels differ by provider.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Don't treat Business Manager eCDN analytics as proof that DNS has switched. Cloudflare can route to the proxy zone based on the incoming hostname while your authoritative DNS or a stacked CDN still points to the legacy CNAME.

1. Log in to your DNS provider account. This example uses Cloudflare.
2. Search for your zone and select it from the list.
3. On the **DNS** tab, locate the hostname that you want to map.
4. Replace all text after "is an alias of" with the DNS CNAME from Business Manager.
5. In the **Status** column, click the cloud until it shows a gray cloud with the tooltip "DNS Only."
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note In Cloudflare, a gray cloud means DNS-only (no proxying). This step shows one of several possibilities. Your experience depends on your DNS provider.
6. Look up the public hostname, including any stacked third-party CDN, and confirm that the CNAME matches the zone target in Business Manager.

If the same root domain is hosted with your DNS provider in a different account, point that DNS at the new zone as well. The root domain (also called the apex domain) is the domain without a subdomain, such as `merchantsite.com` rather than `www.merchantsite.com`. Pointing it at the new zone directs traffic to the new proxy zone instead of the legacy (root) zone.

Then continue with [Remove a Subdomain from a Legacy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_subdomain_from_legacy.htm&release=264.0.0&type=5 "After you migrate a subdomain to the proxy zone, remove it from the legacy zone and delete the self-managed certificate that you uploaded for that subdomain.").
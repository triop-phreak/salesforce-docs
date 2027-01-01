---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1544d1e4c1ae9b61f2b78d5295f8ac62b90d766fe967c70f444fad97c6d3bf77
title: Auto-Renew Up to 500 eCDN Certificates per Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_auto_renew_up_to_500_ecdn_certificates_per_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_auto_renew_up_to_500_ecdn_certificates_per_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f09e45665f2b7545df2cfbc511b335c84cb90956ba85a1167c0b81ed2ea7b6
description: Simplify your annual eCDN certificate renewal process by using Business Manager or CDN-API to auto-renew up to 500 certificates per zone. Previously, you could renew only 50 certificate at a time. When you create a CDN zone in a development, staging, or production instance, select eCDN Managed certificates.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Auto-Renew Up to 500 eCDN Certificates per Zone

Simplify your annual eCDN certificate renewal process by using Business Manager or CDN-API to auto-renew up to 500 certificates per zone. Previously, you could renew only 50 certificate at a time. When you create a CDN zone in a development, staging, or production instance, select eCDN Managed certificates.

**When:** This feature is available on October 7, 2024.

**How:** When you create a CDN zone, you can select to use eCDN Managed certificates in your development, staging, and production instances.

If you use eCDN managed certificates with a third-party CDN stacked on top of eCDN, you must validate the TXT record every 3 months because automatic certifications are on a 3-month rotation. If you’re not using domain control validation (DCV) delegation, TXT records must be updated every 2–3 months. If needed, contact Salesforce support for a DCV delegation UUID to include in your DNS record.

#### See Also

- [Add Managed SSL Certificates](https://help.salesforce.com/s/articleView?id=cc.b2c_add_managed_ssl_certificates.htm&language=en_US&type=5)
- [eCDN Automatic Certificates](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-automatic-certs.html)
- [eCDN Proxy Zone FAQ](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_proxy_zone_faq.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db060c8da9e820bd3ecc27dcaab60767b43911677f3b07e61c72d1d2c200a4eb
title: DNS Mapping for eCDN Zones in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_dns_mapping_for_ecdn_zones.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_dns_mapping_for_ecdn_zones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf0a8c37db9fe5f5b82ad9468aad836b5183e22c8793f68ba535d04176d8364
description: To route a hostname's traffic through its embedded CDN (eCDN) zone, map DNS from your provider to the zone and validate the zone's SSL certificate. Understand the mapping rules, validation methods, and certificate limits before you add or update a certificate.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# DNS Mapping for eCDN Zones in B2C Commerce

To route a hostname's traffic through its embedded CDN (eCDN) zone, map DNS from your provider to the zone and validate the zone's SSL certificate. Understand the mapping rules, validation methods, and certificate limits before you add or update a certificate.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To upload custom certificates and cut over DNS with the CDN Zones API, see [eCDN Custom Certificates](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-custom-certs.html) and [CDN Zones](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones.html#validate-the-hostname-and-cut-over-dns) in the developer documentation.

## Mapping Rules

When you map endpoints for eCDN zones in B2C Commerce, keep these points in mind:

- The DNS Request for Comments (RFC) doesn't support pointing root domains directly to B2C Commerce. When directing root domains to the eCDN CNAME alias, you must use an external service to redirect from the root domain to the subdomain.
- Set up redirects for both HTTP and HTTPS.
- To permanently serve traffic from the root domain (`yourcompany.com`) instead of a subdomain (`www.yourcompany.com`), use a DNS-level solution to direct root domains to the eCDN CNAME alias.
- Proxy zones require a valid SSL certificate.

For the step-by-step DNS procedure, see [Map DNS to an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_map_dns_to_ecdn_zone.htm&release=264.0.0&type=5 "After a hostname is active, map DNS at your provider so that the hostname's traffic routes to its embedded CDN (eCDN) zone. Use this procedure whenever you add or update a certificate for a zone.").

## Certificate Validation Methods

When you add or update an eCDN managed certificate for B2C Commerce, choose a Domain Control Validation (DCV) method:

- **HTTP validation** — use this option when storefront traffic reaches eCDN directly, or when a stacked CDN forwards the DCV HTTP path to eCDN over HTTP and does not redirect that path to HTTPS: `http://<YOUR_DOMAIN>/.well-known/acme-challenge/<TOKEN>`.
- **TXT validation** — use this option when a stacked CDN doesn't forward that HTTP path, or redirects it to HTTPS. To set up DCV delegation, add the DCV delegation CNAME record (which contains the unique identifier, UUID) to your DNS. This CNAME is available in the Certificates table in Business Manager and in the `getCertificates` response as `dcvDelegationRecords`. If neither shows a DCV delegation record, contact Support. Without DCV delegation, add a new TXT record each time the certificate renews, every three months, unless your stacked CDN forwards the HTTP validation path to eCDN. The new TXT values appear about 30 days before the certificate expires. Renewal tries HTTP validation first. Use DCV delegation to avoid this manual step. With DCV delegation, renewal uses the delegated CNAME, so you don't need the HTTP path. Keep that CNAME in place.

Self-managed certificates are validated by uploading your own certificate and private key.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note View certificate details on the Crypto tab in Business Manager from **Administration** | **Sites** | **Embedded CDN Settings** | **Configure Zone**. The expanded view shows certificate type, hosts, issuer, validation method, expiration details, and any TXT or CNAME records or verification actions required for unverified certificates.

## Certificate Limits for B2C Commerce

| Certificate type | Limit | Scope |
| --- | --- | --- |
| Legacy (Universal SSL) certificates (deprecated) | 4 | Per realm |
| Self-managed certificates | 5 | Per realm |
| Auto-renewing eCDN managed certificates | 500 | Per zone |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Auto-renewing eCDN managed certificates (up to 500 per zone) are included at no additional cost. Certificates beyond the legacy (Universal SSL) and self-managed limits have a monthly subscription cost. Salesforce discusses this cost with you at your next contract renewal.
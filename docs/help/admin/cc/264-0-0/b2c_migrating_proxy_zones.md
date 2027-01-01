---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cf8e2ce9dfde8a8970207587e6f4c42005a8ed38d49e71f1bc3697b9b2782f7
title: Legacy Zones and Proxy Zone Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_migrating_proxy_zones.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_migrating_proxy_zones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8758f326841b1e279efa97c9f4dd253276616990915f6d97697f02c48149d93
description: Migrate legacy zones to proxy zones by using B2C Commerce Business Manager or the CDN-API. Proxy zones give you standard eCDN configuration and the latest security features, and they prevent common hierarchy-assignment issues.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Legacy Zones and Proxy Zone Migration

Migrate legacy zones to proxy zones by using B2C Commerce Business Manager or the CDN-API. Proxy zones give you standard eCDN configuration and the latest security features, and they prevent common hierarchy-assignment issues.

A legacy zone is shared across your Development, Staging, and Production instances. Migrating a legacy zone to a proxy zone modernizes your eCDN setup and is a prerequisite for Hyperforce. Perform the migration on each instance (Dev, Staging, and Production), and delete the legacy zone only after every instance has been migrated successfully.

**Legacy zone permission rules**: To prevent damage to the production experience, users on a non-Production instance can't modify subdomains configured on other instances. In addition, users can't modify certificates on a zone with at least one Production instance as origin. However, they can add hostnames to existing zones with Production instance origins. Users on Production instances can modify all CDN settings, even if another Production instance of the same retailer is impacted.

**Legacy zone certificates**: Legacy (root) zones, for example, `brand.com`, support only a self-managed certificate. A legacy zone and a proxy zone for the same hostname can't coexist in the same realm and Cloudflare account. When the same hostname (for example, `us.brand.com`) is served from both a root zone (`brand.com`) and an eCDN proxy zone (ending in `cc-ecdn.net`), you must have a valid certificate in both zones. If either certificate expires, or the proxy zone is missing the hostname, that zone can't serve traffic. Upload a valid certificate or use an eCDN managed auto-renewing certificate.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important If you already have an active legacy zone for a fully qualified domain name (for example, through eCDN or as an existing Cloudflare Orange-to-Orange customer), the legacy zone takes priority over the proxy zone and wildcard custom hostnames don't work. Migrate and remove the legacy zone to resolve the conflict. See [Cloudflare hostname priority](https://developers.cloudflare.com/ssl/reference/certificate-and-hostname-priority/#hostname-priority).

## Migration Steps

Complete these tasks in order:

- [Migrate a Legacy Zone to a Proxy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_migrate_to_proxy_zone.htm&release=264.0.0&type=5 "Start the migration of a B2C Commerce legacy zone to a proxy zone in Business Manager or with the CDN-API. Proxy zones use standard eCDN configuration and the latest security features and prevent common hierarchy-assignment issues. This migration is required to move to Hyperforce, which doesn't support legacy zones."): Start the migration and wait for the new proxy zone to verify.
- [Copy Legacy Zone Settings to a Proxy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_configure_proxy_zone_settings.htm&release=264.0.0&type=5 "After you migrate a B2C Commerce legacy zone to a proxy zone, most settings transfer automatically. Manually copy the two settings that don't transfer, Logpush and rate limiting rules, from the legacy zone to the new proxy zone."): Copy the settings that don't transfer automatically.
- [Create a Custom Hostname with a Custom Certificate](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_create_custom_hostname_with_custom_cert.htm&release=264.0.0&type=5 "When you migrate a legacy zone to a proxy zone, a certificate is automatically created with the validation method set to \"http\". If you need a different validation method, delete the generated certificate and add a custom one. Create the custom certificate in Business Manager for B2C Commerce or use the addCertificateForZone API."): Replace the auto-generated certificate if you need a different validation method.
- [Update Authoritative DNS](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_update_auth_dns.htm&release=264.0.0&type=5 "After you migrate a B2C Commerce legacy zone to a proxy zone, point your storefront's DNS records at the new proxy zone. Get the DNS CNAME record value from the getZonesInfo name property or from Business Manager, and then update the record with your authoritative DNS provider."): Point your DNS records at the new proxy zone.
- [Remove a Subdomain from a Legacy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_subdomain_from_legacy.htm&release=264.0.0&type=5 "After you migrate a subdomain to the proxy zone, remove it from the legacy zone and delete the self-managed certificate that you uploaded for that subdomain."): Remove each migrated subdomain and its self-managed certificate.
- [Delete a Legacy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_delete_legacy_zone.htm&release=264.0.0&type=5 "After you move all subdomains from the B2C Commerce legacy zone to the proxy zone, delete the legacy zone with the Remove Zone option. This is the final step of the proxy zone migration."): Remove the legacy zone after all subdomains are migrated.

1. **[Migrate a Legacy Zone to a Proxy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_migrate_to_proxy_zone.htm&release=264.0.0&type=5)**  
    Start the migration of a B2C Commerce legacy zone to a proxy zone in Business Manager or with the CDN-API. Proxy zones use standard eCDN configuration and the latest security features and prevent common hierarchy-assignment issues. This migration is required to move to Hyperforce, which doesn't support legacy zones.
2. **[Copy Legacy Zone Settings to a Proxy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_configure_proxy_zone_settings.htm&release=264.0.0&type=5)**  
    After you migrate a B2C Commerce legacy zone to a proxy zone, most settings transfer automatically. Manually copy the two settings that don't transfer, Logpush and rate limiting rules, from the legacy zone to the new proxy zone.
3. **[Create a Custom Hostname with a Custom Certificate](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_create_custom_hostname_with_custom_cert.htm&release=264.0.0&type=5)**  
    When you migrate a legacy zone to a proxy zone, a certificate is automatically created with the validation method set to "http". If you need a different validation method, delete the generated certificate and add a custom one. Create the custom certificate in Business Manager for B2C Commerce or use the `addCertificateForZone` API.
4. **[Update Authoritative DNS](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_update_auth_dns.htm&release=264.0.0&type=5)**  
    After you migrate a B2C Commerce legacy zone to a proxy zone, point your storefront's DNS records at the new proxy zone. Get the DNS CNAME record value from the `getZonesInfo` name property or from Business Manager, and then update the record with your authoritative DNS provider.
5. **[Remove a Subdomain from a Legacy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_subdomain_from_legacy.htm&release=264.0.0&type=5)**  
    After you migrate a subdomain to the proxy zone, remove it from the legacy zone and delete the self-managed certificate that you uploaded for that subdomain.
6. **[Delete a Legacy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_delete_legacy_zone.htm&release=264.0.0&type=5)**  
    After you move all subdomains from the B2C Commerce legacy zone to the proxy zone, delete the legacy zone with the Remove Zone option. This is the final step of the proxy zone migration.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b363fe1788ea0d4ce59123e178164c1be0d682b2de9600c289e62eb66ba2f828
title: Migrate Legacy eCDN Zones to Proxy Zones Now to Avoid Site Disruption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_ecdn_migrate_legacy_zones.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_migrate_legacy_zones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f09ec6a62bd90ec511177014374971e8bd0aba76fb0924c4de3e45e275248fd
description: "The August 15, 2026 deadline to migrate from legacy eCDN zones to proxy zones has passed, and legacy zones and HTTP-only traffic are no longer supported. If your site still relies on a legacy zone, or your DNS (including any stacked third-party CDN) still points to a legacy zone’s CNAME, your site is at risk of an outage when that zone is removed or auto-migrated. This risk isn’t always visible: as soon as your proxy zone is active, eCDN routes traffic based on the incoming hostname regardless of what your upstream DNS still points to, so traffic can look normal even when your DNS hasn’t been updated to reflect the migration. Review your configuration and migrate to proxy zones as needed."
products:
  - Cross Cloud
release: "264"
---
# Migrate Legacy eCDN Zones to Proxy Zones Now to Avoid Site Disruption

The August 15, 2026 deadline to migrate from legacy eCDN zones to proxy zones has passed, and legacy zones and HTTP-only traffic are no longer supported. If your site still relies on a legacy zone, or your DNS (including any stacked third-party CDN) still points to a legacy zone’s CNAME, your site is at risk of an outage when that zone is removed or auto-migrated. This risk isn’t always visible: as soon as your proxy zone is active, eCDN routes traffic based on the incoming hostname regardless of what your upstream DNS still points to, so traffic can look normal even when your DNS hasn’t been updated to reflect the migration. Review your configuration and migrate to proxy zones as needed.

**Where:** This change applies to B2C Commerce.

**When:** Legacy eCDN zone support ended on August 15, 2026. Salesforce is now proactively migrating legacy zones and removing inactive legacy zones on a rolling basis.

**How:** In Business Manager, confirm your zone status under **Administration** | **Sites** | **Embedded CDN Settings**. If you’ve already created a proxy zone, verify that your DNS, including any stacked or third-party CDN, points to the proxy zone’s CNAME rather than the legacy zone’s. Once complete, [remove the legacy zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_delete_legacy_zone.htm&type=5&language=en_US). If you haven’t migrated yet, create a proxy zone and copy over your Logpush and Rate Limit rules before you update DNS. Don’t remove a legacy zone until you confirm your DNS points to the proxy zone.

#### See Also

- [_Salesforce Help_: Migrate a Legacy Zone to a Proxy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_migrate_to_proxy_zone.htm&language=en_US)
- [_Salesforce Help_: Legacy Zone and Proxy Zone Migration](https://help.salesforce.com/s/articleView?id=cc.b2c_migrating_proxy_zones.htm&language=en_US)
- [_B2C Commerce Release Notes (25.1)_: Get eCDN Zones Ready for Hyperforce and Improve Site Efficiency](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_25_1_migrate_to_proxy_zones.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f46178c10f3fdb9e2605a31ffd00c6df92c86172476f4e102247229b6b479d43
title: Manage eCDN Trusted IP Addresses in Web Application Firewall (WAF) Custom Rules After Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_trusted_ip_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_trusted_ip_migration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87dbe52bb9577194f0dcd5fdb8bd543aa1ca66481ee240d5fbca139f495d7776
description: Starting in B2C Commerce 26.6, Salesforce migrates your existing Trusted IP Address configurations from legacy Cloudflare access rules to WAF Custom Rules and Managed IP Lists. After the migration, manage these rules through Business Manager for more granular control over trusted traffic. Security rules also support definition at the account level, applying across all zones in the realm without per-zone configuration. Reference Managed IP Lists by both zone-level and account-level rules.
products:
  - Cross Cloud
release: "262"
---
# Manage eCDN Trusted IP Addresses in Web Application Firewall (WAF) Custom Rules After Migration

Starting in B2C Commerce 26.6, Salesforce migrates your existing Trusted IP Address configurations from legacy Cloudflare access rules to WAF Custom Rules and Managed IP Lists. After the migration, manage these rules through Business Manager for more granular control over trusted traffic. Security rules also support definition at the account level, applying across all zones in the realm without per-zone configuration. Reference Managed IP Lists by both zone-level and account-level rules.

**Where:** This change applies to B2C Commerce.

**When:** The migration begins with B2C Commerce 26.6 and rolls out across all customer accounts over approximately 6 weeks.

**Who:** Users with the eCDN Admin or eCDN Viewer role have access to view these rules. Users with the eCDN Admin role on a Production instance have access to create or edit rules.

**How:** After the automatic migration, go to eCDN Settings in Business Manager and select **Configure Zone** | **Security Rules**. Use the Realm Security Rules tab to manage lists and custom firewall rules. Account-level changes apply to the Production instance and automatically apply to all zones in the realm.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note While the legacy model fully bypassed all security checks including DDoS L7 protection, WAF Custom Rules bypass Custom Rules, WAFv2, and Rate Limiting but tune DDoS L7 sensitivity down rather than fully bypassing it. High-volume partner integrations that previously relied on a full DDoS bypass may experience DDoS-related challenges after migration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Trusted IP Skip behavior is enforced at zone scope. A Cloudflare account-level Skip rule doesn't bypass zone-level rules. If you add a new zone to your realm after the migration, make sure that the Skip rule exists at the new zone level for the Managed IP List to take effect against zone-level rules on that zone.

#### See Also

- [_Salesforce Help_: Create and Manage Trusted IP Address Lists (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_trusted_ip_address_lists.htm&language=en_US)
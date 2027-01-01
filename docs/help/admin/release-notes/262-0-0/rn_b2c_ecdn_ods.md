---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed9ddb1c2d7df6585318cb854a9a3ae738077e79ad78109c35cc33175bf28663
title: Use Embedded CDN Capabilities for On-Demand Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_ecdn_ods.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_ods.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6022dc5c507693b639cbfdae1540d8c153d2eeb804daf68b64ee329f6452e16
description: Provision a Default Domain hostname with full B2C Commerce embedded content delivery network (eCDN) capabilities for newly provisioned On-Demand Sandbox (ODS) instances. Use eCDN features, such as edge caching and web app firewalls, and test storefront configurations and security rules in a sandbox that closely mirrors your production setup. The storefront host for ODS instances changes from .dx to .my, including for already-provisioned sandboxes. Business Manager, WebDAV/code upload, jobs, and the Sandbox API remain on the .dx host.
products:
  - Cross Cloud
release: "262"
---
# Use Embedded CDN Capabilities for On-Demand Sandboxes

Provision a Default Domain hostname with full B2C Commerce embedded content delivery network (eCDN) capabilities for newly provisioned On-Demand Sandbox (ODS) instances. Use eCDN features, such as edge caching and web app firewalls, and test storefront configurations and security rules in a sandbox that closely mirrors your production setup. The storefront host for ODS instances changes from .dx to .my, including for already-provisioned sandboxes. Business Manager, WebDAV/code upload, jobs, and the Sandbox API remain on the .dx host.

**Where:** This change applies to B2C Commerce.

**How:** Salesforce automatically enables eCDN for newly provisioned ODS instances via the CDN API. Update external integrations (CORS allowed-origins, third-party whitelists, test URLs) to reference the new .my storefront hostname. The .my certificate is Salesforce-managed and publicly trusted, so no TLS reconfiguration is required. View and manage the eCDN zone, including security and routing rules, in Embedded CDN Settings in Business Manager.

#### See Also

- [_Salesforce Help_: Embedded CDN (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56397a88ddd93ed9905abdf7517acf85cd4b051ba17d0ac3139316254e21299b
title: Delete a Legacy Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_legacy_delete_legacy_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_delete_legacy_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ca4e91168b7feb65228c804b12985ce97b84497595a8a4dfd0436b230cc46e6
description: After you move all subdomains from the B2C Commerce legacy zone to the proxy zone, delete the legacy zone with the Remove Zone option. This is the final step of the proxy zone migration.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delete a Legacy Zone

After you move all subdomains from the B2C Commerce legacy zone to the proxy zone, delete the legacy zone with the Remove Zone option. This is the final step of the proxy zone migration.

Migrate and remove every subdomain from the legacy zone first. See [Remove a Subdomain from a Legacy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_subdomain_from_legacy.htm&release=264.0.0&type=5 "After you migrate a subdomain to the proxy zone, remove it from the legacy zone and delete the self-managed certificate that you uploaded for that subdomain.").

This task is part of the migration sequence. See [Legacy Zones and Proxy Zone Migration](https://help.salesforce.com/s/articleView?id=cc.b2c_migrating_proxy_zones.htm&release=264.0.0&type=5 "Migrate legacy zones to proxy zones by using B2C Commerce Business Manager or the CDN-API. Proxy zones give you standard eCDN configuration and the latest security features, and they prevent common hierarchy-assignment issues.").

Because a legacy zone is shared across your Development, Staging, and Production instances, delete it only after you migrate it successfully on every instance.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Don't remove the legacy zone until an independent DNS lookup of your public hostname confirms that the CNAME is the proxy zone target, including any stacked third-party CDN. Salesforce is removing unused legacy zones. If DNS still points to the legacy CNAME, removing the zone takes the site down.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. On the Embedded CDN Settings page, locate the legacy zone row and click **Remove Zone**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Perform the migration on each instance (Dev, Staging, and Production), and then delete the legacy zone from the Production instance only after it has been successfully migrated on all instances.
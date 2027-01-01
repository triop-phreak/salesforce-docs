---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4b0c6ad671962996be07508c2355aeead98e844508c726b493680178ee35d3f
title: Remove a Subdomain from a Legacy Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_remove_subdomain_from_legacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_remove_subdomain_from_legacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb847e5ba8918f9d23d55bcb394064b343eb62266b1e1d80edba3d4383a12e9e
description: After you migrate a subdomain to the proxy zone, remove it from the legacy zone and delete the self-managed certificate that you uploaded for that subdomain.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Remove a Subdomain from a Legacy Zone

After you migrate a subdomain to the proxy zone, remove it from the legacy zone and delete the self-managed certificate that you uploaded for that subdomain.

Confirm that the subdomain's DNS points to the new proxy zone and that no valid traffic still reaches the legacy zone. The legacy zone's Universal SSL certificate can keep serving valid traffic without errors, making an incomplete cutover easy to miss. See [Update Authoritative DNS](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_update_auth_dns.htm&release=264.0.0&type=5 "After you migrate a B2C Commerce legacy zone to a proxy zone, point your storefront's DNS records at the new proxy zone. Get the DNS CNAME record value from the getZonesInfo name property or from Business Manager, and then update the record with your authoritative DNS provider.").

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. Remove the subdomain from the legacy zone.
    1. Click the trash icon for the legacy zone.
    2. Click **Remove Subdomain**.
4. Delete the self-managed certificate for the subdomain.
    1. On the **Crypto** tab, locate the self-managed certificate for the subdomain and click the **X** icon.
    2. In the confirmation message, click **Delete**.

When all subdomains are migrated and removed, continue with [Delete a Legacy Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_legacy_delete_legacy_zone.htm&release=264.0.0&type=5 "After you move all subdomains from the B2C Commerce legacy zone to the proxy zone, delete the legacy zone with the Remove Zone option. This is the final step of the proxy zone migration.").
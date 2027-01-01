---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fef225694a9b7576e4a1c3cfe469b2dc95a83f6777ce1b0cadd228fead496f89
title: Create an eCDN Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_a_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ae6b397462b3fd5f697e5c463b40d3acb74486c6574365c933b5825dd88fac0
description: The embedded CDN (eCDN) configuration is organized around zones. A zone represents a root or apex domain (for example, example.com). A hostname is a subdomain of a specific zone (for example, www.example.com). Create a zone in Business Manager to route your B2C Commerce storefront traffic through the eCDN.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create an eCDN Zone

The embedded CDN (eCDN) configuration is organized around zones. A zone represents a root or apex domain (for example, `example.com`). A hostname is a subdomain of a specific zone (for example, `www.example.com`). Create a zone in Business Manager to route your B2C Commerce storefront traffic through the eCDN.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

**How zones are derived.** Salesforce B2C Commerce examines the hostname alias files for all your development, staging, and production instances across all your realms. B2C Commerce then aggregates this information and derives the names of zones from the hostname entries in your alias files. For example, if the hostname alias file for your Production instance contains an entry for _www.example.com_, B2C Commerce creates the zone _example.com_.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Embedded CDN settings are specific to each instance (development, staging, and production). You manage the embedded CDN settings individually for each instance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You don't create SCAPI zones. Salesforce auto-provisions one SCAPI zone for your realm. It appears in the zone list on the Production instance only. It doesn't appear in Business Manager or the CDN API on Development or Staging. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

**Before you begin:**

- Register your domain name with your DNS provider before you create a zone. For example, register _www.example.com_ before creating the zone _example.com_.
- eCDN settings are per-instance. Manage dev, staging, and production instances independently. Create and verify zones for each instance type separately.
- After you create a zone, you can't delete it in the user interface. To remove a zone, contact Salesforce Support.
- It can take up to 24 hours for B2C Commerce to create and verify a proxy zone.
- Your ODS realm must be eCDN-enabled before zone creation succeeds. If you see `CDN-API default-domain/hostnames call failed` in the Storefront Fast Setup job, your realm hasn't been provisioned yet. Contact Salesforce Support.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. Click **Add Hostname**.
    
    The Embedded CDN Settings page shows your Default Zone and any existing hostnames.
4. For each hostname in the list that you want to add, click **Create Zone**.
5. On the confirmation dialog, click **Create Zone**.
    
    B2C Commerce automatically adds hostnames after you create and configure the zone and set the zone status to verified.
    
    ![Embedded CDN Settings Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_create_zone_1.png)
6. If you're creating a new zone, refresh the status of the individual zone with the **Refresh Status** link while zone creation is in progress. To check the status of hostname validation, click **Verify Configuration**.
    
    Verification can take up to 24 hours.
7. After the zone is verified and the certificate is active, map DNS so that your custom hostname points directly to the eCDN zone hostname.
    
    See [Map DNS to an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_map_dns_to_ecdn_zone.htm&release=264.0.0&type=5 "After a hostname is active, map DNS at your provider so that the hostname's traffic routes to its embedded CDN (eCDN) zone. Use this procedure whenever you add or update a certificate for a zone.").

The zone is created and verified, and its hostnames are served through the eCDN. Next, add an SSL certificate and configure the zone's settings.

Watch a demo: [Create a Proxy Zone and Add a Hostname](https://salesforce.vidyard.com/watch/ms8AHPfGH2La24mjoKa38Y).

**Next steps**

- To create zones with the CDN Zones API instead, see [CDN Zones](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones.html#storefront-zone-creation) in the developer documentation.
- Add an SSL certificate to the zone. See [Manage SSL Certificates for eCDN Zones](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_ssl_certificates_for_ecdn_zones.htm&release=264.0.0&type=5 "Proxy zones require a valid SSL certificate. Use an eCDN-managed certificate that Salesforce issues and renews automatically, or upload a self-managed certificate in Business Manager and renew it before it expires. After you add or update a certificate, map DNS to route hostname traffic to its eCDN zone.").
- Manage security rules, web application firewall (WAF), analytics, host header override rules, and Page Shield policies for the zone. Click **Configure Zones** and select the zone from the dropdown.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Unlike standard production instances, On-Demand Sandboxes (ODS) zones — including dev and production ODS — don't have a default Block All firewall rule. Salesforce recommends adding at least one custom rule after zone creation. As a starting point, add a rule to block AI crawlers to prevent unwanted automated traffic on your sandbox.

![Configure Zones Security Rules page for an ODS zone showing empty Custom Firewall Rules and Rate Limiting Rules sections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_ods_security_rules_empty.png)

![New Custom Firewall Rule form for an ODS zone showing a Block All expression targeting AI crawler user agents.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_ods_new_custom_rule.png)

![Configure Zones Security Rules page for an ODS zone showing one active custom firewall rule named Block AI crawlers.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_ods_security_rules_with_rule.png)
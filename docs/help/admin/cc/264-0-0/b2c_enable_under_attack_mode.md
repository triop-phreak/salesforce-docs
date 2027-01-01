---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2919588ac43cbe0f009b4c1c6ce0e0d390f4bb8dc0cdeea7ce1446f6fb67bf8
title: Enable Under Attack Mode for an eCDN Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_enable_under_attack_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_enable_under_attack_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6051736c6f866581d7729991df47de98eec31c506a02f557cf3c0526b61f28ed
description: Turn on Under Attack Mode from the Configure Zone screen in Business Manager to present a challenge to every unique visitor to B2C Commerce storefront pages during an active DDoS attack. Use it only as a last resort.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable Under Attack Mode for an eCDN Zone

Turn on Under Attack Mode from the Configure Zone screen in Business Manager to present a challenge to every unique visitor to B2C Commerce storefront pages during an active DDoS attack. Use it only as a last resort.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Under Attack Mode isn't available on SCAPI zones. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

Under Attack Mode is a toggle in the top right corner of all tabs in the Configure Zone screen. When turned on, Cloudflare slows down visits to the targeted storefront and presents a challenge to every unique visitor to storefront pages before allowing access to the site. For background, see [eCDN Zone Settings in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_zone.htm&release=264.0.0&type=5 "Use the Configure Zone screen in Business Manager to manage settings for an embedded CDN (eCDN) zone for B2C Commerce, including certificates, security rules, performance, custom pages, notifications, and logs.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Under Attack Mode doesn't challenge Open Commerce API (OCAPI) Shop, Data, Meta, and Batch API requests (`/dw/shop`, `/dw/data`, `/dw/meta`, `/dw/batch`), the OCAPI token endpoint (`/dw/oauth2/access_token`), or Dynamic Imaging Service URLs (`/dw/image`). Under Attack Mode challenges all other storefront traffic on the zone.

Non-browser clients can't complete the challenge, so their requests to other storefront paths fail while Under Attack Mode is on. Examples include third-party callbacks and webhooks to custom controllers, health checks, and back-end integrations. To keep that traffic working, first create a custom rule that matches only the requests you want to exempt. Select the **Skip** action and the **Skip Security Level** option. Then turn on Under Attack Mode. See [Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&release=264.0.0&type=5).

When an attack targets specific paths, a custom rule with a **Managed Challenge** action is an alternative to turning on Under Attack Mode for the whole zone. See [Create a Custom Firewall Rule for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_create_eCDN_firewall_rule.htm&release=264.0.0&type=5 "Configure a custom firewall rule to control incoming traffic to your B2C Commerce storefront based on specified request parameters.").

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Embedded CDN Settings**.
3. Locate the zone you want to configure, open the zone's actions menu on the right side of the zone row, and select **Configure Zone**.
    
    The Configure Zone screen opens for the selected zone.
    
    **Configure Zone option in zone actions menu**
    
    ![Embedded CDN Settings page showing a zone row actions menu with Configure Zone and Configure Routing Rules options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_open_actions_menu.png)
4. Turn on the **Under Attack Mode** toggle in the zone header, and in the confirmation dialog, click **Enable**.
    
    **Under Attack Mode toggle in zone header**
    
    ![Configure Zone header showing the Under Attack Mode toggle at the top right above zone tabs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_under_attack_toggle.png)

Under Attack Mode shows an interstitial challenge to every unique visitor to storefront pages before allowing access to your storefront.

To turn off Under Attack Mode, switch the toggle off. No confirmation is required.

To customize the challenge page shown while Under Attack Mode is on, see the **I am under attack Page** in [Configure Custom Error Pages for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_custom_error_pages.htm&release=264.0.0&type=5 "Set custom HTML error pages for 500-class and 1000-class errors generated by the embedded CDN for a B2C Commerce zone, using the Configure Zone screen in Business Manager.").
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60730da3a7bd508d5e469266d693f9309c0fb0d85b265186ffec7e5bebaa1ff9
title: Geolocation Lookup for IP Addresses in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_geolocation_lookup_for_ip_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_geolocation_lookup_for_ip_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 708dcb5859b6fc90d1101724da154859b9799060760c524defff9760f86fc305
description: View and validate geolocation lookup for IP addresses.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Geolocation Lookup for IP Addresses in B2C Commerce

View and validate geolocation lookup for IP addresses.

The geolocation associated with a storefront request is available through the API and can also be used in customer group membership rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Shopper Commerce API (SCAPI) geolocation service doesn't support Anycast-related IP addresses. Anycast allows the same IP in multiple locations, and, therefore, can't resolve to one single location.

See Store Geolocation Data.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **IP Address Geolocation Data**.
2. Enter an IP address into the IP Address field and click **Find**, to search for the geolocation associated with it, for example, `127.0.0.1`.
3. View diagnostic information about the geolocation database, which indicates the freshness of the Geolocation data.
    
    The following information, provided to the vendor, can help diagnose issues with improper IP address data:
    
    - Database build time
    - Database published time
    - Database type, for example, `GeoLite1-City`
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6549713620eb45bec54c71cd93cdda2848b6cdfe37d96ea8afaa59a205edc9d0
title: Store Geolocation Data in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_store_geolocation_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_store_geolocation_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1135374da55e12da8c32cbcab1db4eab868fdb8bdd38889761dfedfcef9895ef
description: Salesforce B2C Commerce provides geolocation databases for testing.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Store Geolocation Data in B2C Commerce

Salesforce B2C Commerce provides geolocation databases for testing.

The provided geolocation databases are for the United States and Germany. These geolocations are pre-loaded at the database level and used by the SiteGenesis application store locater feature. This data is primarily intended for testing because you purchase and upload your own database for your implementation.

As part of the instance setup, you can also expand your application to include ZIP codes from external databases. Use this instance setup to perform basic validation on the data once it's loaded. Because the geolocation information becomes less accurate over time, Salesforce recommends that you regularly import updated geolocation data.

If you need information on the IP address lookup geolocation feature, see Creating Customer Promotions Based On Login Location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The geolocation module is only visible if your administrator has assigned the module to the appropriate roles.

Load and test geolocation on the staging instance, then transfer it to production as part of the normal data replication process. The Reference Data organization-level replication task replicates store geolocations.

Use the B2C Commerce APIs to search for stores programmatically.

## Geolocation Lookup

Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Store Locator Data**. Perform a simple lookup of an imported geolocation record based on a country selection and a ZIP code or postal code.

The result is City, State/Province, Postal Code. Latitude, and Longitude.

You can also perform a geolocation lookup for IP addresses, and view diagnostic information that can help diagnose issues with improper IP address data
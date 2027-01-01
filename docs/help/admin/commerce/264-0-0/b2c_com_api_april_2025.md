---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6e4e23a506a6a1465176f193348ff7c4cd3f4fee2e5743136b2eb152f182839
title: April 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_april_2025.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_april_2025.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3efc40ce433d9709b9c8820fd054ee30fbe0ab6dbab56826ca3753840a38a783
description: SCAPI Release
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# April 2025

SCAPI Release

For more detailed release information, see [B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html).

- SCAPI support for the custom Client IP Header and Hybrid Authentication is now enabled on all instances.
- Stricter realm validation for SCAPI requests:
    - For additional security, SCAPI request realm IDs are now verified for correct short code assignment. If the realm ID does not match the short code, an HTTP error status code 404 is returned. You can use Business Manager to find the assigned short code for a realm.
    - As of 04/09/2025, stricter realm validation is enabled on all instance types, including Staging and Production. Make sure you validate your used short codes in Business Manager: Administration > Site Development > Salesforce Commerce API Settings.
- Media type validation of SCAPI requests is enabled on all instance types.
- You can now view HTTP log entries with status codes 5xx in the Log Center, and filter them with the service type scapi.
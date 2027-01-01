---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7f68f98b16c12c4b5d98464be1615820ce28ecd7c05321061ec7d7151ebfbf7
title: Salesforce Platform API Versions 31.0 Through 40.0 Are Being Retired
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_retirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_retirement.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdf9ce0aaec39bd0e89fdc6bab22844b4fe1313456505cd98bb65dfb03e25182
description: Salesforce Platform API versions 31.0 through 40.0 are being deprecated and retired.
products:
  - Cross Cloud
release: "262"
---
# Salesforce Platform API Versions 31.0 Through 40.0 Are Being Retired

Salesforce Platform API versions 31.0 through 40.0 are being deprecated and retired.

**Where:** This change affects these API versions.

Bulk API

31.0, 32.0, 33.0, 34.0, 35.0, 36.0, 37.0, 38.0, 39.0, 40.0

SOAP API

31.0, 32.0, 33.0, 34.0, 35.0, 36.0, 37.0, 38.0, 39.0, 40.0

REST API

31.0, 32.0, 33.0, 34.0, 35.0, 36.0, 37.0, 38.0, 39.0, 40.0

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This change affects all REST APIs that use URIs beneath `/services/data/v_XX.X_/`, including:

- Bulk API
- Connect REST API
- IoT REST API
- Lightning Platform REST API
- Metadata API
- Place Order REST API
- Reports and Dashboards REST API
- Tableau CRM REST API
- Tooling API

**When:** After deprecation (Summer '27), API versions 31.0–40.0 will no longer receive security updates or bug fixes. After retirement (Summer '28), API calls to versions 31.0–40.0 will fail. All integrations must use API version 41.0 or later.
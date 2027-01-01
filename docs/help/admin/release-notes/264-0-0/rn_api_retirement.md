---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faa243600f5905a096285b1db50519463cf6e99cbcfb0cd5e332dc6f07243a06
title: Salesforce Platform API Versions 31.0 Through 40.0 Are Being Retired
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_retirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_retirement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a9e9610baf15d19977a6ef85cc52fef002b7fb4bd8a9a41247dfc98dbe2989
description: Salesforce Platform API versions 31.0 through 40.0 are being deprecated and retired.
products:
  - Cross Cloud
release: "264"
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e838699095572ddb3776e2969938703ed2d355a0655f555dde21ec480faee57
title: AppsFlyer API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_appsflyer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_appsflyer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b23e9fdc0d22b788ae528e652a701ff3d1c9be342c14ec230379c6ae8288a100
description: The AppsFlyer API connector retrieves App Analytics data. Through our API, you can retrieve the data that’s available in the Geo Daily Report in the AppsFlyer Reports section. The report includes Campaigns data, broken down by Countries and Media Sources.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AppsFlyer API Connector

The AppsFlyer API connector retrieves App Analytics data. Through our API, you can retrieve the data that’s available in the Geo Daily Report in the AppsFlyer Reports section. The report includes Campaigns data, broken down by Countries and Media Sources.

The Total Conversions measurement represents the App Installs data. Currently, we provide an aggregated report only, therefore Event and User level data isn’t available through the API.

- Channel: Display
- Data Lag: 1 Day

## Prerequisites

- Valid Account owner API Key – Contact your AppsFlyer representative in order to receive your Key details.
- App ID – The App ID represents the App for which you’re retrieving data, and can be copied from the Apps list in AppsFlyer, or from the URL in a specific App View. App ID should be in the format `idxxxxxxxxxx`.

## Known Issues

AppFlyer applies API rate limit at both the Account level and the App level. We recommend that you process AppsFlyer Data Streams gradually whenever changes are made and re-creations are required.

See _AppsFlyer Help Center_: [Report generation quotas (rate limitations)](https://support.appsflyer.com/hc/en-us/articles/207034366-Report-generation-quotas-rate-limitations).
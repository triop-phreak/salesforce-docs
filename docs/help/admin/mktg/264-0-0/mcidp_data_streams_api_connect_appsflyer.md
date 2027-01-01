---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2454c75416ff0d6dc402cbd4bd2452bcac9eb196492ec3fac712c3436aa326
title: AppsFlyer API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_appsflyer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_appsflyer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8af3449bcd0a6540e939084f4b34cd87284c82e9b70371ff001718362fc13914
description: The AppsFlyer API connector retrieves App Analytics data. Through our API, you are able to retrieve the data that’s available under the ‘Geo Daily Report’ in the AppsFlyer Reports section. The report includes Campaigns data, broken down by Countries and Media Sources.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AppsFlyer API Connector

The AppsFlyer API connector retrieves App Analytics data. Through our API, you are able to retrieve the data that’s available under the ‘Geo Daily Report’ in the AppsFlyer Reports section. The report includes Campaigns data, broken down by Countries and Media Sources.

The ‘Total Conversions’ measurement represents the ‘App Installs’ data. Currently, we provide an aggregated report only, therefore Event and User level data is not available through the API.

- **Channel**: Display
- **Data Lag**: 1 Day

## Prerequisites

- Valid Account owner API Key – Contact your AppsFlyer representative in order to receive your Key details.
- App ID – The App ID represents the App for which you're retrieving data, and can be copied from the Apps list in AppsFlyer, or from the URL in a specific App View. App ID should be in the following format “idxxxxxxxxxx”. Example: id123456.

## Known Issues

The API Rate limit is strict, and is applied on both the Account level and the App level. For this reason, we advise you to process AppsFlyer Data Streams gradually whenever changes are made and re-creations are required.

Additional information on this can be found [here](https://support.appsflyer.com/hc/en-us/articles/207034366-API-Policy).
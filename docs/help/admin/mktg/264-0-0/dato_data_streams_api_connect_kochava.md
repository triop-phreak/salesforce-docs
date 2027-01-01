---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50ca7dd8a4fd6c0865996b5fc0ac5779966797d8cc6eceb9118d832087f1deb6
title: Kochava API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_kochava.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_kochava.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bc94adf92752e70f88e5159715fa236432f29bb9d61fb3ac3b0b8162e761b0b
description: Kochava is a mobile app marketing tracker.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Kochava API Connector

Kochava is a mobile app marketing tracker.

- Channel: Display
- Data Lagging: 1 Day

## Prerequisites

Provide a valid API Key. To obtain an API Key from within the platform, go to the “Account Settings” menu and select “API Keys”. From here, you can either use an existing API key or generate a new one.

## Extended Properties

In order to generate reports within Kochava, you must specify the Time-Zone which the account is related to. This applies to using the API Connector as well, and setting the wrong values might lead to inconsistencies in the data.

The API Connector provides aggregated data at the levels of Campaign, Network and Tracker. It doesn’t currently provide Event Level data. Also, Kochava Installs are mapped to the Total Conversions measurement in Marketing Cloud Intelligence.

## How to QA Your Data

1. Select the relevant App from the Apps drop-down in the Kochava UI.
2. Go to “App Tools” and select “Reports”.
3. Create a new report, set the report type to “Campaign”
4. Make sure you set the “Time Zone” parameter to be the same as the Time Zone you’ve set in the Marketing Cloud Intelligence API connector (under “Extended Properties”).
5. Include the relevant Dimensions and Measurements in the report.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 905bffffffbc9ce8349bf6912221073243e41672930df0f16e7279a3e5c8855f
title: Kochava API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_kochava.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_kochava.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b825816e11643019265211ff826f7c99cedd2674743000cc842ed5dd2efcc736
description: Kochava is a mobile app marketing tracker.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Kochava API Connector

Kochava is a mobile app marketing tracker.

- **Channel**: Display
- **Data Lagging**: 1 Day

## Prerequisites

Provide a valid API Key. To obtain an API Key from within the platform, go to the “Account Settings” menu and select “API Keys”. From here, you can either use an existing API key or generate a new one.

## Extended Properties

In order to generate reports within Kochava, you must specify the Time-Zone which the account is related to. This applies to using the API Connector as well, and setting the wrong values might lead to inconsistencies in the data.

The API Connector provides aggregated data at the levels of Campaign, Network and Tracker. It doesn’t currently provide Event Level data. Also, Kochava Installs are mapped to the Total Conversions measurement in Marketing Cloud Intelligence Data Pipelines.

## How to QA Your Data

1. Select the relevant App from the Apps drop-down in the Kochava UI.
2. Go to “App Tools” and select “Reports”.
3. Create a new report, set the report type to “Campaign”
4. Make sure you set the “Time Zone” parameter to be the same as the Time Zone you’ve set in the Marketing Cloud Intelligence Data Pipelines API connector (under “Extended Properties”).
5. Include the relevant Dimensions and Measurements in the report.
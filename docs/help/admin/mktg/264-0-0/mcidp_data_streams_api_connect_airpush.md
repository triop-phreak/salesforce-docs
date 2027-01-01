---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f94b0bc94fc456d02952d802b7cf5a143dcbd5ea5d7396964e187f28500e8205
title: AirPush API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_airpush.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_airpush.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49951f98ed5dafdc484cf7b7ddddca84901c047e0419dc88b7c596e64204b82f
description: Airpush is a mobile ad network that displays data on mobile advertising.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AirPush API Connector

Airpush is a mobile ad network that displays data on mobile advertising.

- **Channel**: Display
- **Data Stream Types**:
    - Ads
    - Conversion Tags
- **Data Lag**: 1 Day

## Prerequisites

Authentication Key - The Authentication Key can be found in AirPush under the API tab

## Details

- The Airpush API retrieves all the data relevant to the Account. Since there are no profiles in Airpush, the profile in Marketing Cloud Intelligence Data Pipelines is set to 'Default'
- To validate your data compare it to the view in the Custom Reports section under the Reports tab in Airpush. Make sure that the date range in Airpush is compatible with the date range in Marketing Cloud Intelligence Data Pipelines.
- When validating your data the Campaign level view in the Custom Report section displays rows with no Measurements data. Dates with no Measurements data are not processed in Marketing Cloud Intelligence Data Pipelines, so they won’t be displayed in the Marketing Cloud Intelligence Data Pipelines view. If you see dates in Airpush that aren’t displayed in Marketing Cloud Intelligence Data Pipelines check to see if they have delivery metrics, if not they were not processed.
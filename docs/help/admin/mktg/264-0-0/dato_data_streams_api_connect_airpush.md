---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa4f77c20be803451b95cbefcb9fc901805019f72c8cdba418fb0833233f4d91
title: AirPush API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_airpush.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_airpush.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9e275ed2a9341bcc9a44beff8809e84a6ae77e174f57e349f1ada8112d218c3
description: Airpush is a mobile ad network that displays data on mobile advertising.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# AirPush API Connector

Airpush is a mobile ad network that displays data on mobile advertising.

- Channel: Display
- Data Stream Types:
    - Ads
    - Conversion Tags
- Data Lag: 1 Day

## Prerequisites

Authentication Key - The Authentication Key can be found in AirPush under the API tab

## Details

- The Airpush API retrieves all the data relevant to the Account. Since there are no profiles in Airpush, the profile in Marketing Cloud Intelligence is set to 'Default'
- To validate your data compare it to the view in the Custom Reports section under the Reports tab in Airpush. Make sure that the date range in Airpush is compatible with the date range in Marketing Cloud Intelligence.
- When validating your data the Campaign level view in the Custom Report section displays rows with no Measurements data. Dates with no Measurements data are not processed in Marketing Cloud Intelligence, so they won’t be displayed in the Marketing Cloud Intelligence view. If you see dates in Airpush that aren’t displayed in Marketing Cloud Intelligence check to see if they have delivery metrics, if not they were not processed.
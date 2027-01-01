---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efb70f013ad0cc6922fbad25c69fd1d125d63156134bad66f5bb4539f8c446ff
title: Comscore API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_comscore.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_comscore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4ba4cb6b2d2cd9094d41f8c0da359e733e8325cc8ee9ce4784b4bb590f88e8e
description: Comscore provides a comprehensive, consistent, and unique view of media consumption across media and screens to accurately capture modern media consumption
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Comscore API Connector

Comscore provides a comprehensive, consistent, and unique view of media consumption across media and screens to accurately capture modern media consumption

- Channel: Ad verification
- Data Lag: 2 Days

## Prerequisites

- A valid Comscore username and password

## Details

- To create a view in Comscore that will correspond to the view in Marketing Cloud Intelligence choose the relevant study and navigate to the 'Audience Reports' then select the 'Key Metrics' report. Set the Dimensions field to 'All Placements', If you chose to retrieve creative level data instead of placement, choose 'All Creatives'. For the best results, export the report with a daily granularity.
- The connector supports retrieving vCE2.0 type studies. If you have vCE1 type studies you want to update to vCE2.0, contact you Comscore representative.
- Marketing Cloud Intelligence retrieves different Measurements from this API. However, only Gross Impression is mapped automatically, the rest of the Measurements are available but are unmapped. If you wish to map these Measurements, use Manual Mapping.
- View Percentage type Measurements in a Media Buy granularity (or Creative, if you choose to retrieve data at the Creative level instead of the placement). Beyond that level the Measurement won’t aggregate correctly. The total value of these type of measurements will not match the value in the source platform. If you want to view these measurements on other levels other than the Media Buy/Creative level, create them as Calculated Measurements in the Marketing Cloud Intelligence platform.
- Target Measurements are retrieved according to the targeting set on the study level.

## Extended Properties

- Creative Level Data (instead of placement level data) - Checking this checkbox retrieves creative data instead of Placement (Media Buy level) data.
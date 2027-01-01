---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 916bdccb5a4df2cc1d025d629aff24220a1ca978ca0d05984111de7d92c27e5d
title: Google My Business API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_gmybiz.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_gmybiz.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d1ed81346405dfb24ae17110e530d7b801a59e42d63e54ac4a735b5ccd444f3
description: The Google My Business API connector retrieves data related to listings of businesses that are advertised on Google.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google My Business API Connector

The Google My Business API connector retrieves data related to listings of businesses that are advertised on Google.

By using this API, you are able to retrieve both your Business details, including your business’ name, photos, phone number and more, and your listings performance - such as the following actions that were made, including calls, driving directions requests and more.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note According to a recent update from Google, their API now provides a more precise representation of data, showcasing solely the number of unique impressions and engagements. This can cause a discrepancy in your data.

- Channel: Social Earned
- Data Lag: 1 day

## Prerequisites

Valid User & Password

## Details

- When using Generic Data Stream Type, it is recommended to map the ‘locationName’ field as the Main Entity Key for the Insights report, and the ‘reviewID’ for the Reviews report.
- The newly added ‘Location Selector’ will allow you to add up to 20 locations by which the data will be broken down by.
- You can only process data up to 18 months back from the requested date.

## General Setup

In the Extended Properties section, choose one of the two available reports then choose the appropriate Data Stream Type. If you decide to map the data using the 'Generic' data stream type, please refer to the 'Details' section of this article for a mapping best practice.

The available reports are:

- Location Insights – This report will retrieve the data that’s displayed under the ‘Insights’ tab in Google My Business platform, including the following views:
    - “Where customers view your business on Google”
    - “Customer actions”
    - “Phone calls”
- Reviews –This report will retrieve the data that’s displayed under the ‘Reviews’ tab in Google My Business platform.
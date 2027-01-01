---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b32f1bed636a7e4fc9783b72e0ee3881b0f10b54ab6345000141edd0c94651b
title: CallRail API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_callrail.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_callrail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f67c43b1e69f646c054266436197cd8ed0c9db8c42e65ca2a396e15b67f95b8
description: CallRail is a call tracking platform.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# CallRail API Connector

CallRail is a call tracking platform.

- **Data Lag**: 1 Day

## Prerequisites

API Key - Contact your CallRail representative to receive an API key.

## Details

- Validating your data can be done in two ways:
    1. In CallRail go to Activity > Calls > Call Log and view the data in a day granularity.
    2. In CallRail go to Reports > Acquisition > Calls by landing page then define your date range.
- All fields retrieved are unmapped by default. After you save the data stream you’ll be directed to the mapping screen. Map according to usage, for example - the connector retrieves UTM fields, however, if these don't match your use case then there's no need to map them.
- The data stream type you choose should correspond to the result you wish to achieve. If you wish to analyze your calls data alone, map the data to the Generic data stream type. If you wish to view the data along side your Paid Search data you can either map it to the Generic Data Stream type and use Data Fusion to match it with the Paid Search data, or you can use the Conversions Data Stream type and map the data using Custom Measurements.
- The Date in CallRail data streams is the call date.
- There are two call measurements - 'Total Calls' and 'Calls'.
    1. Total Calls - Displays all the calls made from a number in a LIFETIME format. To view this measurement it’s best to either map it as a Dimension (with 'Update Entities Attributes' enabled) or map it as a Measurement and display it for a specific day and a specific number. This Measurement shouldn’t be viewed aggregated.
    2. Calls - The basic summable measurement.

## Extended Properties

- Get Caller Details - This checkbox is unchecked by default. After it is checked it retrieves personal data.
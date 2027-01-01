---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f58bf885dfc9c736d04c6238fc3026cb1a53f4d02e98c3802112d3a662ff810b
title: Google Analytics Attribution API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_ganlattrib.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_ganlattrib.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 127481d03995e75a67f127ec22200df5e51447487ff21372df4c026d0563daee
description: The Google Analytics Attribution tool is available on the Google Analytics platform. It enables a view of the conversion path a client goes through before the conversion takes place. Tracking starting in the client's first interest until the conversion takes place, across different marketing channels.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Analytics Attribution API Connector

The Google Analytics Attribution tool is available on the Google Analytics platform. It enables a view of the conversion path a client goes through before the conversion takes place. Tracking starting in the client's first interest until the conversion takes place, across different marketing channels.

- Data Lag: 1 day

## Prerequisites

Google Analytics credentials

## General Setup

The General, Advanced, and Data Stream Custom Attributes sections setup is the same as other API connectors.

## Extended Properties

Under the Dimensions and Measurements fields enter the Google Analytics fields you wish to retrieve. Separate the fields separated by a comma ',' and match the syntax specified in the GA API Explorer. You can retrieve only 7 Dimensions per Data Stream connection. According to the fields chosen, select the appropriate data stream type, you can choose either one of the Web Analytics data stream types or an existing generic data stream type. You can’t create a new generic data stream type while setting up the connector.

After you click Save you’ll be directed to the mapping screen, the mapping process is the same as in the TotalConnect connector. After you’re done mapping the fields, click Save, data is retrieved for the last 30 days.
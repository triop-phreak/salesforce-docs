---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 077f448495121f392e7d816ca64dac1f37aa601e3bdbbd9137c8338fc6608702
title: Google Analytics Attribution API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_ganlattrib.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_ganlattrib.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ef0056647d4077234ee15087733b0a5bcd03b4f1cda27c28b08f129d44e8281
description: The Google Analytics Attribution tool is available on the Google Analytics platform. It enables a view of the conversion path a client goes through before the conversion takes place. Tracking starting in the client's first interest until the conversion takes place, across different marketing channels.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Analytics Attribution API Connector

The Google Analytics Attribution tool is available on the Google Analytics platform. It enables a view of the conversion path a client goes through before the conversion takes place. Tracking starting in the client's first interest until the conversion takes place, across different marketing channels.

- **Data Lag**: 1 day

## Prerequisites

Google Analytics credentials

## General Setup

The General, Advanced, and Data Stream Custom Attributes sections setup is the same as other API connectors.

## Extended Properties

Under the Dimensions and Measurements fields enter the Google Analytics fields you wish to retrieve. Separate the fields separated by a comma ',' and match the syntax specified in the GA API Explorer. You can retrieve only 7 Dimensions per Data Stream connection. According to the fields chosen, select the appropriate data stream type, you can choose either one of the Web Analytics data stream types or an existing generic data stream type. You can’t create a new generic data stream type while setting up the connector.

After you click Save you’ll be directed to the mapping screen, the mapping process is the same as in the TotalConnect connector. After you’re done mapping the fields, click Save, data is retrieved for the last 30 days.
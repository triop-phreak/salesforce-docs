---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: da577ad2837cbfd73e19dbbc2ded68cd03cd7ba82c024f4fcfeebb9ad61c52dd
title: CdpDataStreams Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_CdpDataStreams_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpDataStreams_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86641940f2aee3f888d04d1192208e8f2733523c76d2613cb6e56647cb22b070
description: Run Data 360 data streams.These methods are for CdpDataStreams. All methods are static.Start a data stream run to read from a source and update a data lake object.
---
# CdpDataStreams Class

Run Data 360 data streams.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## CdpDataStreams Methods

These methods are for CdpDataStreams. All methods are static.

- **[runDataStream(recordIdOrDeveloperName, interactive)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpDataStreams_static_methods.htm#apex_ConnectAPI_CdpDataStreams_runDataStream_1)**  
    Start a data stream run to read from a source and update a data lake object.

### runDataStream(recordIdOrDeveloperName, interactive)

Start a data stream run to read from a source and update a data lake object.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.DataStreamActionResponse runDataStream(String recordIdOrDeveloperName, Boolean interactive)

#### Parameters

recordIdOrDeveloperName

Type: String

Record ID or developer name of the data stream.

interactive

Type: Boolean

Indicates whether to perform fast format conversion for the data stream (true) or not (false).

#### Return Value

Type: [ConnectApi.DataStreamActionResponseOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_data_stream_action_response.htm "Represents an action on a data stream.")
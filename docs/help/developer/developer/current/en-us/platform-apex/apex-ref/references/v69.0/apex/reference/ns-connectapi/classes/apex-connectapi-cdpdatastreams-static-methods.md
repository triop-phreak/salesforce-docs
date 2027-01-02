---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cabb8f35251545c2907a45fb35698e7c5623401482d1d67f9342269b0967a8d3
title: CdpDataStreams Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpdatastreams-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpdatastreams-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95ac4ae0110f8434fbca632c6fe8675d220bd541967d0d8b0135f51de6115303
products:
  - Salesforce Platform
---

# CdpDataStreams Class

Run Data 360 data streams.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpDataStreams Methods

These methods are for `CdpDataStreams`. All methods are static.

-   **[runDataStream(recordIdOrDeveloperName, interactive)](#rundatastreamrecordidordevelopername-interactive)**  


    Start a data stream run to read from a source and update a data lake object.


### `runDataStream(recordIdOrDeveloperName, interactive)`

Start a data stream run to read from a source and update a data lake object.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DataStreamActionResponse runDataStream(String recordIdOrDeveloperName, Boolean interactive)`



#### Parameters

- _recordIdOrDeveloperName_

    - : Type: String

      Record ID or developer name of the data stream.

- _interactive_

    - : Type: Boolean

      Indicates whether to perform fast format conversion for the data stream (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.DataStreamActionResponseOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-data-stream-action-response.md)


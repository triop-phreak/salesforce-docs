---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1980b9124bd6effd7b2dbcc600e2543bdfe53131964f6cb9e420147086457378
title: getSignedRecordingUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-getsignedrecordingurl.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getsignedrecordingurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d216ce62dbbfc00d165126470aa37b212b3008b7a7c728db8465215d32a3d76
products:
  - Service Cloud
---

# getSignedRecordingUrl

Get the signed recording URL.

## Signature

**note:** You need to enable the signedUrl capability in the agent config to use this feature.

`getSignedRecordingUrl(recordingUrl, vendorCallKey, callId) → Promise.<SignedRecordingUrlResult>`

**Returns:** [SignedRecordingUrlResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-signedrecordingurlresult.md) — Represents the result when getting the signed recording URL.

## Parameters

| Field         | Type   | Description                |
| ------------- | ------ | -------------------------- |
| recordingUrl  | string | The URL for the recording. |
| vendorCallKey | string | Vendor call key.           |
| callId        | string | ID of the call.            |

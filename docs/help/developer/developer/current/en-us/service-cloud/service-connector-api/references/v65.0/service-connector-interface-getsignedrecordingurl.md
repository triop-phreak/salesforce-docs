---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7edf8fbd1a8bd3e199d4c0fa65ad212a30d70be3006f9535b53e74f6bb748678
title: getSignedRecordingUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-getsignedrecordingurl.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getsignedrecordingurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7c415c4e05e61b3db95bf22fbe6a90bea2b82ca84cd1268db0fcd8fb431630a
products:
  - Service Cloud
---

# getSignedRecordingUrl

Get the signed recording URL.

## Signature

**note:** You need to enable the signedUrl capability in the rep config to use this feature.

`getSignedRecordingUrl(recordingUrl, vendorCallKey, callId) → Promise.<SignedRecordingUrlResult>`

**Returns:** [SignedRecordingUrlResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-signedrecordingurlresult.md) — Represents the result when getting the signed recording URL.

## Parameters

| Field         | Type   | Description                |
| ------------- | ------ | -------------------------- |
| recordingUrl  | string | The URL for the recording. |
| vendorCallKey | string | Vendor call key.           |
| callId        | string | ID of the call.            |

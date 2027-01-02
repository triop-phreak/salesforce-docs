---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 424f6cd102a51b9fd251cb1e48429c4700bec5845a876ef8146a69f6ca3b0cdd
title: getSignedRecordingUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-getsignedrecordingurl.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getsignedrecordingurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88fbe98ed953cc147ceec17f40a42a14eb56795e53ad71c32ab7711429ca12a3
products:
  - Service Cloud
---

# getSignedRecordingUrl

Get the signed recording URL.

## Signature

**note:** You need to enable the signedUrl capability in the rep config to use this feature.

`getSignedRecordingUrl(recordingUrl, vendorCallKey, callId) → Promise.<SignedRecordingUrlResult>`

**Returns:** [SignedRecordingUrlResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-signedrecordingurlresult.md) — Represents the result when getting the signed recording URL.

## Parameters

| Field         | Type   | Description                |
| ------------- | ------ | -------------------------- |
| recordingUrl  | string | The URL for the recording. |
| vendorCallKey | string | Vendor call key.           |
| callId        | string | ID of the call.            |

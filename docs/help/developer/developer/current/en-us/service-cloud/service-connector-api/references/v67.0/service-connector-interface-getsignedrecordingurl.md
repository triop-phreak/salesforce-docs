---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71328bc862848e9bbb038ac8b17adc81d0ed45674d6ee5d567bc0e008cc06a55
title: getSignedRecordingUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-getsignedrecordingurl.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getsignedrecordingurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c14412bc16fa02605f114e4702e4b10f1bd388f51aefe4fed75c4adf2fcabff
products:
  - Service Cloud
---

# getSignedRecordingUrl

Get the signed recording URL.

**note:** You need to enable the signedUrl capability in the rep config to use this feature.

## Signature

`getSignedRecordingUrl(recordingUrl, vendorCallKey, callId) → Promise.<SignedRecordingUrlResult>`

**Returns:** [SignedRecordingUrlResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-signedrecordingurlresult.md) — Represents the result when getting the signed recording URL.

## Parameters

| Field         | Type   | Description                |
| ------------- | ------ | -------------------------- |
| recordingUrl  | string | The URL for the recording. |
| vendorCallKey | string | Vendor call key.           |
| callId        | string | ID of the call.            |

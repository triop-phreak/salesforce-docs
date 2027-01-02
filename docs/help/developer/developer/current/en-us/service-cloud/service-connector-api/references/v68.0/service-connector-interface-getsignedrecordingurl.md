---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 682d5970a24b788c6e555ccd944e9ae98357d8c9af5035c6c24a13ef006c56bf
title: getSignedRecordingUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-getsignedrecordingurl.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getsignedrecordingurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 346bc074af5f20a70c63f2ed4548d52bdf96b987c0529f9dbe64a9a7ba7dbac0
products:
  - Service Cloud
---

# getSignedRecordingUrl

Get the signed recording URL.

**note:** You need to enable the signedUrl capability in the rep config to use this feature.

## Signature

`getSignedRecordingUrl(recordingUrl, vendorCallKey, callId) → Promise.<SignedRecordingUrlResult>`

**Returns:** [SignedRecordingUrlResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-signedrecordingurlresult.md) — Represents the result when getting the signed recording URL.

## Parameters

| Field         | Type   | Description                |
| ------------- | ------ | -------------------------- |
| recordingUrl  | string | The URL for the recording. |
| vendorCallKey | string | Vendor call key.           |
| callId        | string | ID of the call.            |

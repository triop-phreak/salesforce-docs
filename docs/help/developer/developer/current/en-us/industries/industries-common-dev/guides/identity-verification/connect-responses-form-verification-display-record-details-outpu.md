---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c6f6042a0f8e1bd819a93958a83fd79629040bd259c9868c83d911e42595873
title: Form Verification Display Record Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/connect-responses-form-verification-display-record-details-outpu.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-verification-display-record-details-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e0829d1f08ddf64e1a8b9f63be68a43dff64ccc876ff85a6b1e489696ef14f5
products:
  - Industry Solutions
---

# Form Verification Display Record Details

Output representation of form verification display record details response.

## JSON Example



```nolang

  “displayRecordDetails”: {
	“displayRecordId”: “001axxxxxxx”,
	“displayRecordName”: “SomeReferenceRecord”
  }

```

## Properties

| Property Name       | Type   | Description                                                                            | Filter Group and Version | Available Version |
| ------------------- | ------ | -------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `displayRecordId`   | String | ID of the record that's shown to the user after identity verification is successful.   | Small, 58.0              | 58.0              |
| `displayRecordName` | String | Name of the record that's shown to the user after identity verification is successful. | Small, 58.0              | 58.0              |

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfd53a91cc32c6d9896632ff8553a7237a22db05c26974310a1f06efb0deec13
title: Live Call Autofill (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-live-call-autofill.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-live-call-autofill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1065b783da2606afb124b575bf888cb1538da477b864b35311778180cdb59865
products:
  - Health
---

# Live Call Autofill (POST)

Fills empty form fields with values extracted from a live voice call transcript.

## Resource


```nolang
/connect/health/digital-health-insurance/live-call-autofill
```

## Available Version

69.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "voiceCallId": "0LQxx0000000001AAA",
  "formSchema": "{\"type\":\"object\",\"properties\":{\"phone\":{\"type\":\"string\",\"description\":\"Phone number the Medicare beneficiary gave for contact, digits only.\"}}}"
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`voiceCallId`|String|The ID of the VoiceCall record whose transcript is used to fill the form.|Required|
|`formSchema`|String|A JSON object, as a string, that describes the empty form fields to fill. Each property key is a field label.|Required|

## Response Body for POST

[Live Call Autofill](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-live-call-autofill-output.md)

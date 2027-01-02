---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3834dd024ade5f0e3be3c2c26199385bb0436c9dee8b0c91ae1495f07db921f
title: Live Call Autofill Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-live-call-autofill-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-live-call-autofill-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 072dbe761b46c36f0edf249aaec2e7c50b6434a92e9bdb5d931973a4d77dac43
products:
  - Health
---

# Live Call Autofill Input

The voice call to read and the form schema to fill.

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

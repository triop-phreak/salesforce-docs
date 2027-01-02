---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4917ce6a384a338644d084c7d48f86e626da6250dbbb0c821a9ebd60589102be
title: ConnectApi.RecordAlertActionParameterInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/input-classes/apex-connectapi-input-record-alert-action-parameter.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-record-alert-action-parameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f085ac769b444b08a662fbed9e39a8c0d9eb51bec890a30562df8a2e9d636310
products:
  - Industry Solutions
---

# ConnectApi.RecordAlertActionParameterInput

Representation of the record alert action parameters.

| Property | Type                                                                                                                                         | Description                                                                                  | Required or Optional | Available Version |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `name`   | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | The parameter name.<br>Note: You can specify `effectiveDate` when the action type is snooze. | Optional             | 54.0              |
| `value`  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | The parameter value.                                                                         | Optional             | 54.0              |

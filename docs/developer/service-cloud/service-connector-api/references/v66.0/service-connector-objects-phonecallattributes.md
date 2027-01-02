---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1dfb2d4a05efc4242b79611efc2db78b3fc94f8fd11a93415809d4345073297
title: PhoneCallAttributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-phonecallattributes.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecallattributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dae73b9f00c282dcd821384d8472af491a4d9bb6af823e60d48d04f10e19438
products:
  - Service Cloud
---

# PhoneCallAttributes

Represents the attributes for the phone call using key value pairs in a JSON object.

## Constructor

`new PhoneCallAttributes(param)`

## Objects Where Used

- [`PhoneCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecall.md)

## Parameters

| Field                       | Type    | Description                                                                                                                |
| --------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| param                       | object  | Parameters associated with the call attributes.                                                                            |
| param.dialerType            | string  | The dialer type of the call. Options are `OutboundPreview` and `None`.                                                     |
| param.hasSupervisorBargedIn | boolean | Indicates whether the supervisor has barged into the call (`true`) or not (`false`).                                       |
| param.isAutoMergeOn         | boolean | For multi-party calls, indicates that the call can’t be put on hold and should be auto-merged.                             |
| param.isConsultCall         | boolean | Indicates whether the call is a consult call (`true`) or not (`false`).                                                    |
| param.isOnHold              | boolean | Indicates whether the call is on hold (`true`) or not (`false`).                                                           |
| param.parentId              | string  | The ID of the call that’s a parent to this call.                                                                           |
| param.participantType       | string  | The participant type associated with the call. Options include `Agent`, `Initial_Caller`, `Third_Party`, and `Supervisor`. |
| param.voiceCallId           | string  | The ID of the voice call.                                                                                                  |

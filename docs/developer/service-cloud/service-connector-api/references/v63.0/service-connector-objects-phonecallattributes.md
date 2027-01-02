---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74cad169a88705719ba83c16087f66f134d2803f3c0fbd76e29709b55ffe44db
title: PhoneCallAttributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-phonecallattributes.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phonecallattributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87b70cfb0f43e7d92a5d243b3c689b0bd6a45e94e4b7282f7ac40cabed024af3
products:
  - Service Cloud
---

# PhoneCallAttributes

Represents the attributes for the phone call using key value pairs in a JSON object.

## Constructor

`new PhoneCallAttributes(param)`

## Objects Where Used

- [`PhoneCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phonecall.md)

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

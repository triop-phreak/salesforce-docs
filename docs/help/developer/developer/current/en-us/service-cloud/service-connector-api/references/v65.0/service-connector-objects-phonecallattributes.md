---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8795e9c226afe1b3959fc0a713bac23e8c4f1dfda01e2efddd8e45c2c3386a71
title: PhoneCallAttributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-phonecallattributes.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-phonecallattributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c370b40b9dbc1d69c406abea1d1205bb6dd0a87fc1b801f0bc6608750eca8e91
products:
  - Service Cloud
---

# PhoneCallAttributes

Represents the attributes for the phone call using key value pairs in a JSON object.

## Constructor

`new PhoneCallAttributes(param)`

## Objects Where Used

- [`PhoneCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-phonecall.md)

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

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6852ccfc8f96c73f3f3d95638fcd292a8acc9d8413453ebf3cff7fb63330a7fe
title: customError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-customerror.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-customerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f4d277e827db16c47da1f93cae25ded89e1d890e97593847edb40101eb1196d
products:
  - Service Cloud
---

# customError

Represents a custom error.

## Constructor

`new CustomError(param)`

## Functions Where Used

- [`acceptCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`addParticipant`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`conference`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`declineCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`dial`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`endCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`getAgentStatus`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`getPhoneContacts`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`hold`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`mute`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`pauseRecording`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`resume`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`resumeRecording`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`setAgentConfig`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`setAgentStatus`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`superviseCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`supervisorBargeIn`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`supervisorDisconnect`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`unmute`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)

## Parameters

| Field           | Type     | Description                                                                                                                                                                                                                                                                        |
| --------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param           | object   | Contains the parameters associated with the custom error message.                                                                                                                                                                                                                  |
| param.labelName | string   | The name of the custom label in your org. This name is defined when you create the custom label for the error message.                                                                                                                                                             |
| param.namespace | string   | The alphanumeric identifier of your Salesforce org’s namespace prefix. The namespace is a part of the label that makes up the required full name used for managed packages. The full name is `<namespace.labelName>`. If you don’t have a namespace prefix, set this value to `C`. |
| param.message   | CallInfo | Optional. Additional details about the message for logging purposes. This field is optional and is not exposed.                                                                                                                                                                    |

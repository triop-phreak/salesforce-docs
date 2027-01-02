---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63c8afe95692cfb7218d324d5bdf0eb2f8bb16c48268c4f9534d78fed889355f
title: customError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-customerror.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-customerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ab2625f783f9b04c184ab6a342be9ca19b3fc33b5c0e1e0fcdf29c55652947c
products:
  - Service Cloud
---

# customError

Represents a custom error.

## Constructor

`new CustomError(param)`

## Functions Where Used

- [`acceptCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-acceptcall.md)
- [`addParticipant`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-addparticipant.md)
- [`conference`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-conference.md)
- [`declineCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-declinecall.md)
- [`dial`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-dial.md)
- [`endCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-endcall.md)
- [`getPhoneContacts`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getphonecontacts.md)
- [`hold`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-holdcall.md)
- [`mute`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-mute.md)
- [`pauseRecording`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-pauserecording.md)
- [`resume`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-resume.md)
- [`resumeRecording`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-resumerecording.md)
- [`setAgentConfig`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-setagentconfig.md)
- [`setAgentStatus`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-setagentstatus.md)
- [`superviseCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-api-supervisecall.md)
- [`supervisorBargeIn`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-api-supervisorbargein.md)
- [`supervisorDisconnect`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-api-supervisordisconnect.md)
- [`unmute`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-unmute.md)

## Parameters

| Field           | Type   | Description                                                                                                                                                                                                                                                                        |
| --------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param           | object | Contains the parameters associated with the custom error message.                                                                                                                                                                                                                  |
| param.labelName | string | The name of the custom label in your org. This name is defined when you create the custom label for the error message.                                                                                                                                                             |
| param.namespace | string | The alphanumeric identifier of your Salesforce org’s namespace prefix. The namespace is a part of the label that makes up the required full name used for managed packages. The full name is `<namespace.labelName>`. If you don’t have a namespace prefix, set this value to `C`. |
| param.message   | string | Optional. Additional details about the message for logging purposes. This field is optional and is not exposed.                                                                                                                                                                    |

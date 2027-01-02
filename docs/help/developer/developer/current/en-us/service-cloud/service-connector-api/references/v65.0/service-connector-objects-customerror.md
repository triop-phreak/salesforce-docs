---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94f46f1a4a3b56da54f8bca8799d456468ac5ef63d84d84c6c2e4f120c25e869
title: customError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-customerror.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-customerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3198adea82604f68efc5a0a5ec6dea8b5516d5d604ea354410ef7999da83ae2e
products:
  - Service Cloud
---

# customError

Represents a custom error.

## Constructor

`new CustomError(param)`

## Functions Where Used

- [`acceptCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-acceptcall.md)
- [`addParticipant`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-addparticipant.md)
- [`conference`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-conference.md)
- [`declineCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-declinecall.md)
- [`dial`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-dial.md)
- [`endCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-endcall.md)
- [`getAgentStatus`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getagentstatus.md)
- [`getPhoneContacts`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getphonecontacts.md)
- [`hold`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-holdcall.md)
- [`mute`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-mute.md)
- [`pauseRecording`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-pauserecording.md)
- [`resume`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-resume.md)
- [`resumeRecording`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-resumerecording.md)
- [`setAgentConfig`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-setagentconfig.md)
- [`setAgentStatus`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-setagentstatus.md)
- [`superviseCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisecall.md)
- [`supervisorBargeIn`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisorbargein.md)
- [`supervisorDisconnect`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisordisconnect.md)
- [`unmute`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-unmute.md)

## Parameters

| Field           | Type   | Description                                                                                                                                                                                                                                                                        |
| --------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param           | object | Contains the parameters associated with the custom error message.                                                                                                                                                                                                                  |
| param.labelName | string | The name of the custom label in your org. This name is defined when you create the custom label for the error message.                                                                                                                                                             |
| param.namespace | string | The alphanumeric identifier of your Salesforce org’s namespace prefix. The namespace is a part of the label that makes up the required full name used for managed packages. The full name is `<namespace.labelName>`. If you don’t have a namespace prefix, set this value to `C`. |
| param.message   | string | Optional. Additional details about the message for logging purposes. This field is optional and is not exposed.                                                                                                                                                                    |

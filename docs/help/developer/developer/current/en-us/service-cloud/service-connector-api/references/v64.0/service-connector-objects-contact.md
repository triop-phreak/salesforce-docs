---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b1281f4f4635c9adcc47a441a9ccad63dbfcac1ba0357ac9f35a1d161ffc72c
title: Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-contact.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f5aa813c64ef1199e1a6a99ea2c2fa13cad479b5e9f03759f3b718746e7a70d
products:
  - Service Cloud
---

# Contact

Represents information about a contact.

## Constructor

`new Contact(param)`

## Functions Where Used

- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-addparticipant.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-dial.md)
- [`getContacts()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getcontacts.md)
- [`getPhoneContacts()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getphonecontacts.md)

## Objects Where Used

- [`ContactsResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-contactsresult.md)
- [`PhoneCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-phonecall.md)
- [`PhoneContactsResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-phonecontactsresult.md)

## Parameters

| Field               | Type                                  | Description                                                                                                                                                                     |
| ------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param               | object                                | Parameters associated with a contact.                                                                                                                                           |
| param.id            | string                                | Optional. The unique contact ID.                                                                                                                                                |
| param.listType      | string                                | Optional. The type of destination list for the contact. Possible values: `All`, `Conference`, `Transfer`.                                                                       |
| param.type          | string                                | Optional. The type of the contact. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`.                                                                               |
| param.name          | string                                | Optional. The label for this contact to be displayed in the UI.                                                                                                                 |
| param.phoneNumber   | string                                | Optional. The phone number associated with this contact.                                                                                                                        |
| param.prefix        | string                                | Optional. Any prefix to be dialed before dialing the number (for example, “+1”).                                                                                                |
| param.extension     | string                                | Optional. Any extension to be dialed after dialing the number.                                                                                                                  |
| param.endpointARN   | string                                | Optional.                                                                                                                                                                       |
| param.queue         | string                                | Optional. The unique ID of the contact center queue.                                                                                                                            |
| param.availability  | string (Constants.AGENT_AVAILABILITY) | Optional. Value for rep availability. This is only used when `SharedCapabilitiesResult.hasAgentAvailability` is set to `true`. Possible values: `AVAILABLE`, `BUSY`, `OFFLINE`. |
| param.queueWaitTime | string                                | Optional. The estimated queue wait time (measured in seconds) calculated by the telephony, Messaging, or CCaaS provider.                                                        |

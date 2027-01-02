---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e0d3db251b895087b819fde422ca00aee169a4dcdded472b799bbe58c4979d7
title: Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-contact.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 108623a237697b7171d1cff5166c5277aaf932860f610435bd27af403e509fca
products:
  - Service Cloud
---

# Contact

Represents information about a contact.

## Constructor

`new Contact(param)`

## Functions Where Used

- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-addparticipant.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-dial.md)
- [`getContacts()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getcontacts.md)
- [`getPhoneContacts()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getphonecontacts.md)

## Objects Where Used

- [`ContactsResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contactsresult.md)
- [`PhoneCall`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecall.md)
- [`PhoneContactsResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecontactsresult.md)

## Parameters

| Field               | Type                                  | Description                                                                                                                                                                        |
| ------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param               | object                                | Parameters associated with a contact.                                                                                                                                              |
| param.id            | string                                | Optional. The unique contact ID.                                                                                                                                                   |
| param.listType      | string                                | Optional. The type of destination list for the contact. One of these values: `All`, `Conference`, `Transfer`.                                                                      |
| param.type          | string                                | Optional. The type of the contact. One of these values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`.                                                                              |
| param.name          | string                                | Optional. The label for this contact to be displayed in the UI.                                                                                                                    |
| param.phoneNumber   | string                                | Optional. The phone number associated with this contact.                                                                                                                           |
| param.prefix        | string                                | Optional. Any prefix to be dialed before dialing the number (for example, “+1”).                                                                                                   |
| param.extension     | string                                | Optional. Any extension to be dialed after dialing the number.                                                                                                                     |
| param.endpointARN   | string                                | Optional.                                                                                                                                                                          |
| param.queue         | string                                | Optional. The unique ID of the contact center queue.                                                                                                                               |
| param.availability  | string (Constants.AGENT_AVAILABILITY) | Optional. Value for rep availability. This is only used when `SharedCapabilitiesResult.hasAgentAvailability` is set to `true`. Allowed values are: `AVAILABLE`, `BUSY`, `OFFLINE`. |
| param.queueWaitTime | string                                | Optional. The estimated queue wait time (measured in seconds) calculated by the telephony, Messaging, or CCaaS provider.                                                           |

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f4cfa6d55bc0b0da78862b6ba418bacf10aa0553fc4d683634d37fa062d88b1
title: getPhoneContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-getphonecontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getphonecontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e627f17f17b4cdb3e949d33cffc69a8eb1510e3791d0614d4e84cca6f95879e
products:
  - Service Cloud
---

# getPhoneContacts

Get a list of phone contacts and contact types.

## Signature

This method is called when speed dial is clicked to get the agent’s phone contacts.

`getPhoneContacts() → Promise.<PhoneContactsResult>`

**Returns:** [PhoneContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phonecontactsresult.md) — Represents the result when getting a list of phone contacts.

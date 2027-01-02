---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ea8b0bcf4b0da4366c8dba0198f905135f2157de3fc9eab353fe64a69d10ca1
title: getContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-getcontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8d469844f2cdd9ac11345fd64b8bb1b485919b5e83a650897ac970dba8cba5f
products:
  - Service Cloud
---

# getContacts

Get a list of Messaging and phone contacts and contact types.

## Signature

This method is called when Messaging transfer or speed dial is clicked to get the agent’s contacts.

`getContacts() → Promise.<ContactsResult>`

**Returns:** [ContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-contactsresult.md) — Represents the result when getting a list of Messaging or phone contacts.

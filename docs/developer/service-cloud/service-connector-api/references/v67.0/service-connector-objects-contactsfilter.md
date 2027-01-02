---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abc33aa6a126227887c5ea49c5613ab59d3668db53eacce63b677ad8de6fb953
title: ContactsFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-contactsfilter.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-contactsfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17534c5143ab54a5ea9d0fece553745d1e466faf4e85e5d2f02d3fa60188802b
products:
  - Service Cloud
---

# ContactsFilter

Criteria object used to filter the result set returned by getContacts.

## Signature

`ContactsFilter`

## Fields

| Field    | Type                    | Description                                                                                                    |
| -------- | ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| contains | string                  | Search term to match against contact names or numbers. Required: No                                            |
| limit    | number                  | Maximum number of contacts to return. Required: No                                                             |
| offset   | number                  | Number of records to skip (for pagination). Required: No                                                       |
| types    | CONTACTS_FILTER_TYPES[] | Array of contact types (`Agent`, `PhoneBook`, `Queue`, `PhoneNumber`) used to narrow the results. Required: No |

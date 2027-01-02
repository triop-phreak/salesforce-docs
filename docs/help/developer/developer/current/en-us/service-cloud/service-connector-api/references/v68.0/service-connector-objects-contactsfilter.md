---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe61bf745e33f6223b7a800bc08e7c11296541aa3a2a3d91eb0d6b49612636e9
title: ContactsFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-contactsfilter.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-contactsfilter.html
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

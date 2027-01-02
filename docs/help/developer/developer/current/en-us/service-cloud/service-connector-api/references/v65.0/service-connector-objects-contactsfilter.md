---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9241e6d57be4ce4349f8206fa71886dbee6e38ba3f03508f165b5f16070772c0
title: ContactsFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-contactsfilter.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-contactsfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e904e39e6e655f1564dc0735c2202ed1c0de687713ac65826f68eb5701e955f1
products:
  - Service Cloud
---

# ContactsFilter

Criteria object used to filter the result set returned by getContacts.

## Signature

`ContactsFilter`

## Fields

| Field    | Type                    | Description                                                                                       | Required |
| -------- | ----------------------- | ------------------------------------------------------------------------------------------------- | -------- |
| contains | string                  | Search term to match against contact names or numbers.                                            | No       |
| limit    | number                  | Maximum number of contacts to return.                                                             | No       |
| offset   | number                  | Number of records to skip (for pagination).                                                       | No       |
| types    | CONTACTS_FILTER_TYPES[] | Array of contact types (`Agent`, `PhoneBook`, `Queue`, `PhoneNumber`) used to narrow the results. | No       |

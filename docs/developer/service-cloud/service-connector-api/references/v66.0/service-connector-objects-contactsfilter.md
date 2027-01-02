---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90998ac13be511140980cd928b87d2061bf54cd57e4be4c90b929220ab7de1f8
title: ContactsFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-contactsfilter.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contactsfilter.html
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

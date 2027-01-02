---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60a050445e919ac35ab605af66328aecce95cdbed9c9349d71b3c3c0f68ce27f
title: QuoteLineItemRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-quotelineitemrecipient.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-quotelineitemrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53e02197a25309bee7f10adb3d9cc9f21a954bc104f871d63c0248d201b53073
products:
  - Energy and Utilities
---

# QuoteLineItemRecipient

Each row represents a site, employee, or other objects for which services are being quoted. This could include details such as the recipient's name, contact information, associated site or location, and any specific requirements or preferences for the quoted services. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the customer's location to install or deliver the product or service.

This field is a relationship field.

- **Relationship Name**: Location
- **Refers To**: Location

### ServicePointId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service point associated with the quote line item recipient to deliver the service.

This field is a relationship field.

- **Relationship Name**: ServicePoint
- **Refers To**: ServicePoint

**See Also**

- [QuoteLineItemRecipient](https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-quotelineitemrecipient.html)

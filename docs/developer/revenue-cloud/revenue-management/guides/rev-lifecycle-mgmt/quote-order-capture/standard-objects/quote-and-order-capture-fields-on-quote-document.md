---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a8543cadc742d9819e71ec4e243a58ed70150cecb85ed8a3c1f2d192ab5c218
title: Transaction Management Fields on Quote Document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-fields-on-quote-document.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-fields-on-quote-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944b182592aefd5d82ee5bac06915b1b0d4653571e0ca1c6f4cebe62857a5244
products:
  - Revenue Cloud
---

# Transaction Management Fields on Quote Document

Standard and custom fields extend the standard Quote Document object for use in Transaction Management to represent information about quote documents. This object is available in API version 61.0 and later.

## Special Access Rules

To view these fields, you must have the Revenue Cloud Advanced license. See [Quote Document](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotedocument.htm) for fields on the Salesforce platform object.

## Fields

### Document Template

**Type:** String

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The template ID used for generating the quote document.

### Status

**Type:** Picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status of the quote document.

Possible values are:

-   `Completed`
-   `Failed`
-   `Generating`
-   `In Progress`
-   `None`
-   `Queued`

The default value is `None`.


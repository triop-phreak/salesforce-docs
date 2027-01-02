---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ada9610588c21cb158106c348f583887334e0c6aa43965ca191628fffd65c906
title: RecordAggregationObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/tooling-objects/tooling-api-objects-recordaggregationobject.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-recordaggregationobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35e85be9b4c62322744db4f4055f3503de36188b1573dca284a78209e0ca1086
products:
  - Industry Solutions
---

# RecordAggregationObject

Represents an object in the record aggegation join sequence. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To access this object, you must have the Record Aggregation permission set license and the Record Aggregation Access permission.

## Fields

### AssociatedObject

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The API name of the object associated with this record aggregation object.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The developer name of the record aggregation object. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### FilterLogic

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Logical sequence in which the record aggregation object filters associated with this record aggregation object are applied to the associated object's records. If you define two or more record aggregation object filters, but don’t specify the sequence in which to apply the filters, the filters are applied by using a logical AND expression.

  Available in API version 60.0 and later.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The language of the record aggregation object.
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Label for the record aggregation object.

### RecordAggregationDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The record aggregation definition with which this record aggregation object is associated.

  This field is a relationship field.

- **Relationship Name**: RecordAggregationDefinition
- **Relationship Type**: Lookup
- **Refers To**: RecordAggregationDefinition

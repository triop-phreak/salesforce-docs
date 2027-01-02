---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9dae0e045b621458c6f378222c3a322a25ce2a07dc38a860b59152e945aa6ed
title: RecordAlertCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/sforce-api-objects-recordalertcategory.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-recordalertcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f588f3d4e3ce455ee4d41c4b3d7c81b460f93a42a21db850c217cae1a101025
products:
  - Industry Solutions
---

# RecordAlertCategory

Represents a category to group and present record alerts. This object is available in API version 54.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### Description

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The description of the RecordAlertCategory.

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The language of the RecordAlertCategory.

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The user-interface name of the RecordAlertCategory.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix of the RecordAlertCategory.

### Severity

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Indicates the degree of impact that an alert in this category can have.

  Possible Education Cloud values are:

  - `High`
  - `Low`
  - `Medium`
    Possible Financial Service Cloud values are:

  - `Error`
  - `Info`
  - `Warning`


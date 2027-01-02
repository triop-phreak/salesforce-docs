---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acfefb29c27841998b6afeb20ba848b95326ec5964e4b68651be63f7d32576d8
title: UserAssistanceCpblTmpl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userassistancecpbltmpl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userassistancecpbltmpl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8de729a5fa5a7da0fe80532e15d245f11e13fa0c3bdf7357da2e794c487dfcb
products:
  - Salesforce Platform
---
# UserAssistanceCpblTmpl

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CapabilityType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### ExecutionPlan

- **Type:** textarea
- **Properties:** Create, Update

### IsPublished

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the UserAssistanceCpblTmpl.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this UserAssistanceCpblTmpl value. This display value is the internal label that doesn't get translated.

### TemplateDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update


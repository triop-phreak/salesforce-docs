---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90ca8b4da972dd0fff46adc88a630cca3a0c83c12fb6dc3296423c76010ca203
title: SecurityCustomBaseline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-securitycustombaseline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-securitycustombaseline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4caacb4dbadd33bb61bb6c351b216d84012cdf62817fa1124eb49a63478df99e
products:
  - Salesforce Platform
---
# SecurityCustomBaseline

Provides the ability to read, create, and delete user-defined custom security baselines, which define an org’s security standards.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- You must have the “View Health Check” permission to read a custom baseline, and the “Manage Health Check” permission to create, edit, or delete one.

## Fields

### Baseline

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The definition of an org’s security settings standards.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 41.0
- **Description:** Sets the baseline as the default in Security Health Check.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the presence status.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the category node.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with the package.


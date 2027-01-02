---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68b76ede9811d67214aa4b99004f8a2e644006825820fca9d33e2132eaf22c67
title: ContentHubRepository
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contenthubrepository.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenthubrepository.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ca2102e40f628f30ab59466b05309ab67d013c4acc699a44585e40d5e6373a8
products:
  - Salesforce Platform
---
# ContentHubRepository

Represents a Files Connect external data source such as Microsoft SharePoint or OneDrive for Business.

## Version

Introduced in API version 33.0.

## Special Access Rules
- Chatter and Files Connect must be enabled for the organization.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the record in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Master label for the external data source. This display value is the internal label and does not get translated.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The data source type. Possible values are:

- `contenthubGoogleDrive`
- `contenthubOffice365`
- `contenthubOneDrive`
- `contenthubSharepoint`
- `contenthubBox`
- `contenthubQuip`


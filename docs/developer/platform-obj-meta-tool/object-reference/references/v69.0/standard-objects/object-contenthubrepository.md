---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7e5b375077eaec8a08c95d8b52e8ae6868de8788dddd5fe1bf03c8285a1b41d
title: ContentHubRepository
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contenthubrepository.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contenthubrepository.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50361397af06342069e392d720eee5ccc2f8af460122f3a8296f6d018fae68c4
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


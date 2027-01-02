---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8a13ea3ae0ca906b6dd7394ebb1b3842569c943a93d150ea89e7a1f0ffb9aa6
title: ServicePresenceStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicepresencestatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43760249625d252743924a0959d0d220b3b9d9d70474671c54e24410d4be45b4
products:
  - Salesforce Platform
---
# ServicePresenceStatus

Represents a presence status that can be assigned to a service channel.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsSlackOnlyStatus

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 58.0

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the presence status.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the presence status.


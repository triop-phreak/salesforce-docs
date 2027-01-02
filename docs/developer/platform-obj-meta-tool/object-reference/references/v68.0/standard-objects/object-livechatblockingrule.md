---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 571573b139ba9c2e161ebc242c4a33996ec30c4c68b107a623f9004367a1c428
title: LiveChatBlockingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-livechatblockingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatblockingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4a8c6781c9e8420664faad335fb0bf2d7d466c5abeb33152ee43728b964500d
products:
  - Salesforce Platform
---
# LiveChatBlockingRule

Represents a rule for blocking chat visitors’ IP addresses from starting new chats with agents.

## Version

Introduced in API version 34.0.

## Supported Calls

`create()`, `delete()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- To create a new rule, you must be logged in with the “Customize Application” permission or as a system administrator.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the blocking rule—for example, the reason why the given IP address or range of addresses is being banned from starting new chats.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FromIpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The IP address of the user that you want to block, or the beginning of the range of IP addresses you want to block. If you want to block a range of IP addresses, indicate the end of the range in the `ToIpAddress` field. If you don’t indicate an IP address in the `ToIpAddress` field, the only IP address that will be blocked is the IP address in the `FromIpAddress` field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the blocking rule.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the blocking rule.

### OwnerType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### ToIpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** (Optional) The end of the range of IP addresses that you want to block. The range begins with and includes the IP address in the `FromIpAddress` field, and it ends with and includes the IP address in the `ToIpAddress` field.

## Usage

Use this object to query and manage rules for blocking customers from starting new chats with agents.


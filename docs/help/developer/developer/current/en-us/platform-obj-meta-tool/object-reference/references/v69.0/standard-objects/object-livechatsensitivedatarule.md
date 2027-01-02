---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9e066d8feabcaf30539c6762b53feec48493397a0a1f4c9573d4024ec2e9f71
title: LiveChatSensitiveDataRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-livechatsensitivedatarule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatsensitivedatarule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f96588187335a3f9683643ddec469f5794a23a81a0d7d7ea43d2e8381f1a173
products:
  - Salesforce Platform
---
# LiveChatSensitiveDataRule

Represents a rule for masking or deleting data of a specified pattern. Written as a regular expression (regex).

## Version

Introduced in API version 35.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### ActionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The action to take on the text (remove or replace) when the sensitive data rule is triggered.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the sensitive data rule—for example, “Block social security numbers.”

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### EnforceOn

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Determines the roles on which the rule is enforced. The value is determined using bitwise OR operation. There are seven possible values:

1. Rule enforced on Agent
2. Rule enforced on Visitor
3. Rule enforced on Agent and Visitor
4. Rule enforced on Supervisor
5. Rule enforced on Agent and Supervisor
6. Rule enforced on Visitor and Supervisor
7. Rule enforced on Agent, Visitor, and Supervisor

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether a sensitive data rule is active (`true`) or not (`false`). Default value (if none is provided) is `false`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the sensitive data rule.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the sensitive data rule.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Pattern

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The pattern of text blocked by the rule. Written as a JavaScript regular expression (regex).

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** Indicates the priority level of a Chat.

### ProcessingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0

### Replacement

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The string of characters that replaces the blocked text (if `ActionType` `Replace` is selected).

### Version

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0

## Usage

Use this object to mask or delete data of specified patterns, such as credit card, social security, phone and account numbers, or even profanity.


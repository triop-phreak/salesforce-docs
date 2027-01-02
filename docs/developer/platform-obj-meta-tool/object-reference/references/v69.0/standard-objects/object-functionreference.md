---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49c7702edc84688c5b876d2c726083d57810a16f71fcbbc1610c89b3dbcd7cf4
title: FunctionReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-functionreference.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-functionreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46e5dcfca472b0b17fae5dd779b018afa5a53ca1238af45a3b408aea979be756
products:
  - Salesforce Platform
---
# FunctionReference

Represents a deployed Salesforce Function associated with an org.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Access

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The label for whether managed components can access across namespaces.

The default value is `Public`.
- **Possible values:**
  - **Global** — Global — The managed components can access across namespaces.
  - **Public** — Public (default) — The managed components can access within the same namespace.
- **Default value:** Public

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the Function.

### FunctionName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The developer name of the Function. This name is case sensitive and uses the format “`project name`-`function name`”. This field is unique within your organization.

### ImageReference

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Stores details about an image associated with a function. This is internal only, used by packaging only, and should not be editable or set by the customer.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language code for the Function, such as “en_US”.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The master label for the Function.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The namespace prefix that is associated with this object. This object is available in API version 53.0 and later. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

## Usage

Treat FunctionReference records as read-only records used to get information about a specific Function associated with your org. To invoke Functions, use the Apex `functions.Function` class invoke methods. To deploy and associate Functions with your org, use Salesforce CLI commands associated with Functions, as described in the [Salesforce Functions developer documentation](https://developer.salesforce.com/docs/platform/functions/guide/index.html).

FunctionReference is not supported in Trialforce templates or org snapshots.


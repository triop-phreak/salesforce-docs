---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e854312bcd49812084c2cfe0a2550967c57b69cd840ddc184a062d5f59f86064
title: Scontrol
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-scontrol.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scontrol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcbd530c18b88462ef2bfc7bac6f69944fa8abfb0a27d70fb9371ce78b62ddec
products:
  - Salesforce Platform
---
# Scontrol

A custom s-control, which is custom content that is hosted by the system but executed by the client application.

Represents a custom s-control, which is custom content that the system hosts, but client applications execute. An s-control can contain any type of content that you can display or run in a Web browser.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- - Your organization must be using Enterprise, Developer, or Unlimited Edition and be enabled for custom s-controls.
- Customer Portal users can’t access this object.

## Fields

### Binary

- **Type:** base64
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 2.0
- **Description:** Binary content of this custom s-control, such as an ActiveX control or a Java archive. Can be specified when created, but not when updated. Limit: 5 MB.

### BodyLength

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The length of the custom s-control. Label is **Binary Length**.

### ContentSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Specifies the source of the s-control content, either custom HTML, a snippet (s-controls that are included in other s-controls), or a URL.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the custom s-control.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **S-Control Name**.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### EncodingKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Picklist of character set encodings, including ISO-08859-1, UTF-8, EUC, JIS, Shift-JIS, Korean (ks_c_5601-1987), Simplified Chinese (GB2312), and Traditional Chinese (Big5).

### Filename

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An uploaded object to display when the custom s-control is added to a custom link. Can be a Java applet, an ActiveX control, or any other type of desired content.

### HtmlWrapper

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Required. HTML page that will be delivered when the user views this custom s-control. This HTML page can be the entire content of the custom s-control, or it can reference the binary. Limit: 1,048,576 characters. Label is **HTML Body**.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Name of this custom s-control. Label is **Label**.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 8.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SupportsCaching

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Indicates whether the s-control supports caching (`true`) or not (`false`).
- **Default value:** false

## Usage

Use custom s-controls to manage custom content that extends application functionality. All users can view custom s-controls, but the “Customize Application” permission is required to create or update custom s-controls.


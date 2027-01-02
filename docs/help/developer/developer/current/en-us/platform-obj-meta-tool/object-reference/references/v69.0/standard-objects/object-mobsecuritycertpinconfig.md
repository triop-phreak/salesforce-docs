---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28e0caf4d3eedccdec8100546e42b97553b75c1790a1429864dc3ef5f6465936
title: MobSecurityCertPinConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mobsecuritycertpinconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobsecuritycertpinconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ff931999fd17edfb9f2ca44b148e01bf5996ef93a0d1c557248eb8dd43089ff
products:
  - Salesforce Platform
---
# MobSecurityCertPinConfig

Configuration of mobile security certificate pinning on the Salesforce mobile app with Enhanced Mobile Security.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Accessing this object requires the Enhanced Mobile App Security add-on subscriptions and the Enforce Enhanced Mobile App Security user permission.

## Fields

### CertificateHash

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique identifier for the certificate.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API.

### DomainName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the domain.

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The default value is False.
- **Default value:** false

### IsSubdomainIncluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The default value is False.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The two-to five-character code that represents the language and locale ISO.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The master label of the mobile security pin.

### MobilePlatform

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The mobile operating system.
- **Possible values:**
  - **Android** — Android
  - **iOS** — iOS

### MobileSecurityAssignmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates the ID of the mobile security assignment.

This is a relationship field.
- **Relationship name:** MobileSecurityAssignment
- **Relationship type:** relationship
- **Refers to:** [MobileSecurityAssignment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobilesecurityassignment.html)

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SeverityLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The severity level of a mobile security policy.
- **Possible values:**
  - **Critical** — Critical
  - **Error** — Error
  - **Info** — Info
  - **Warn** — Warn

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of pin
- **Possible values:**
  - **AuthServer** — AuthServer — Authentication Server
  - **Resource** — Resource


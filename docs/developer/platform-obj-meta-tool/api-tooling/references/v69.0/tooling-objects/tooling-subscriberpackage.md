---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1f2a35c55189314305bfe7140dabf1dcf152bf8d1190b1f4f46186b2a49c9d8
title: SubscriberPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-subscriberpackage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 149351063ed61f38df424ef32a1503ba6758c895547662cc1258fcb2138bfaf5
products:
  - Salesforce Platform
---

# SubscriberPackage

Represents an installable package (first- or second-generation) across all Salesforce instances.

## Version

Introduced in API version 36.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `Query`

## Fields

### Description

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the package.

### IsPackageValid

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates whether the package metadata is available consistently across all Salesforce instances. If this value is `false`, the package is unavailable for installation.

### Name

- **Type:** name
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the package.

### NamespacePrefix

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** Namespace prefix that identifies the components of your package in the subscriber’s org.

### PackagingModel

- **Type:** text
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0

## Usage

Represents a package that can be installed. To query this object, include an ID (begins with 033) in your SOQL WHERE clause.


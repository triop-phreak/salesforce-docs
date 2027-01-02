---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63df6607a484d07262dbe1d5df835b7346d28c7194f6e3382fab4b1b63698757
title: CallCenter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-callcenter.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecc566a2e59b8b54b7608c2c570392d59ad0f56a02ebb0362c8de6147e6ef98b
products:
  - Salesforce Platform
---
# CallCenter

Represents a call center, which is a logical representation of a single computer-telephony integration (CTI) system instance in an organization.

## Version

Introduced in API version 8.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### AdapterUrl

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 23.0
- **Description:** An optional field that specifies the location of where the CTI adapter is hosted. For example, `http://localhost:11000`.

### CustomSettings

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 25.0
- **Description:** Specifies settings in the call center definition file, such as whether the call center uses the Open CTI, and SoftPhone properties, such as height in pixels.

This field is available for Open CTI and in API version 25.0 or later.

### InternalName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** The internal name of the call center.

Limit is 80 characters.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** The name of the call center.

Limit is 80 characters.

### Version

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 18.0
- **Description:** The version of the CTI Toolkit used to create the call center (for versions 2.0 and later).

## Usage

Create a call center or query an existing call center.


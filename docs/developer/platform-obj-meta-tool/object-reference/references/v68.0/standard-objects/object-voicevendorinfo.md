---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b2c12567e8662cb659e35e327bc7ff53341f05bcb7f039fb3965706f9bc4d6
title: VoiceVendorInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicevendorinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicevendorinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4af38a37b81303b962a580c6090c389f5e8024852eb233ab3b89d05d84af4d10
products:
  - Salesforce Platform
---
# VoiceVendorInfo

Represents information about the Salesforce Voice or Sales Dialer provider’s vendor.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### CorporateNumber

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The standard number that users can choose to display when making outgoing calls.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Specifies whether the vendor is active or not.

### LocalPresenceDefaultNumber

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The default routing number that’s available for incoming local presence calls.

### TenantConfigVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The version of the Service Cloud Voice tenant configuration.

### VendorAccountKey

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The account key of the vendor.

### VendorProviderName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the vendor.

### VendorType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The name of the telephony vendor.


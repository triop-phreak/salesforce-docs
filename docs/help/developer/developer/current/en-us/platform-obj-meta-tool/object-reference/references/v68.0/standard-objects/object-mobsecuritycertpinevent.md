---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d86a6c1639d212e157bcb0d05bc2a6391450f1673a8abaf054a6ca027715bd5
title: MobSecurityCertPinEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mobsecuritycertpinevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobsecuritycertpinevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 878d29a440dae2c192a6f730f27071d60a2a43748cee0bebde39486492729e48
products:
  - Salesforce Platform
---
# MobSecurityCertPinEvent

The event of mobile security certificate pinning on the Salesforce mobile app with Enhanced Mobile Security.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules
- Accessing this object requires the Enhanced Mobile App Security add-on subscriptions and the Enforce Enhanced Mobile App Security user permission.

## Fields

### AppPackageIdentifier

- **Type:** string
- **Properties:** Create
- **Description:** The unique identifier for the certificate.

### AppVersion

- **Type:** string
- **Properties:** Create
- **Description:** The version of the app.

### CertPinResults

- **Type:** string
- **Properties:** Create
- **Description:** The results of certificate pinning.

### DeviceIdentifier

- **Type:** string
- **Properties:** Create
- **Description:** The hardware IDs or IDs to uniquely identify a mobile device.

### DeviceModel

- **Type:** string
- **Properties:** Create
- **Description:** The model of the mobile device.

### EventDate

- **Type:** datetime
- **Properties:** Create, Nillable
- **Description:** The date of the certificate pinning event.

### EventDescription

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The description of the certificate pinning event.

### EventIdentifier

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The ID of the certificate pinning event.

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0
- **Description:** The universally unique identifier of the event.

### OsName

- **Type:** string
- **Properties:** Create
- **Description:** The name of the operating system.

### OsVersion

- **Type:** string
- **Properties:** Create
- **Description:** The version of the operating system.

### ReplayId

- **Type:** id
- **Properties:** Nillable
- **Description:** The position of the event in the event stream.

### UserId

- **Type:** reference
- **Properties:** Create
- **Description:** This is polymorphic relationship field.
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### WebkitVersion

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The version of the web browser engine developed by Apple.


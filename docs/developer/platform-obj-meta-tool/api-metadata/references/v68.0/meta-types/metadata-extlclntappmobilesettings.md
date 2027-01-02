---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f02d0b1651bb7148ca42e4f96e4c11c659abc00514de892db182920e3601fcbe
title: ExtlClntAppMobileSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-extlclntappmobilesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappmobilesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63823514ab5e4394a5a49f15277bb3dd8f4f356254d16d43e03cb47f0b9465e0
products:
  - Salesforce Platform
---
# ExtlClntAppMobileSettings

Represents an external client app’s mobile app settings, such as screen lock on a mobile device.

**note:** The ExtlClntAppMobileSettings metadata type is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppMobileSettings components have the suffix `.ecaMobile` and are stored in the `extlClntAppMobileSettings` folder.

## Version

Introduced in API version 64.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the associated external client app.

### isScreenLockEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the mobile app locks the screen after a specified timeout value.

### label

- **Type:** string
- **Required:** No
- **Description:** Label for the external client app’s mobile app settings configuration.


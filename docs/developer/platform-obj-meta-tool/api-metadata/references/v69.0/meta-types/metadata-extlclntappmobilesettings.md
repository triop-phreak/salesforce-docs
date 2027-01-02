---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 673ab3c3bc114debb2db7c4aa4965f67ee81658fb83ad3de21254c95871b6046
title: ExtlClntAppMobileSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntappmobilesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappmobilesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1da69c7b1975d4d592990f7f7da23127480118a7f06f7e9f7c67c809aff325e5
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


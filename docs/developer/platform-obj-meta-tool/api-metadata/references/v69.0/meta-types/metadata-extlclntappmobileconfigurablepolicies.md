---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 028df09ea1404955f6dafdce0cab3c86b234b4afafbea89673b73385d75b8551
title: ExtlClntAppMobileConfigurablePolicies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntappmobileconfigurablepolicies.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappmobileconfigurablepolicies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df962bf06d8b8c972590d03d08e1443589a37406d28a31d3e68dd79086991e8
products:
  - Salesforce Platform
---

# ExtlClntAppMobileConfigurablePolicies

Represents an external client app’s mobile policies configuration.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppMobileConfigurablePolicies components have the suffix `.ecaMobilePlcy` and are stored in the `extlClntAppMobilePolicies` folder.

## Version

Introduced in API version 64.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the associated external client app.

### label

- **Type:** string
- **Required:** No
- **Description:** Label for the external client app’s mobile policies configuration.

### screenLockTimeout

- **Type:** ScreenLockTimeout (enumeration of type string)
- **Required:** Yes
- **Description:** When `isScreenLockEnabled` is true in the associated ExtlClntAppMobileSettings metadata type, `screenLockTimeout` represents the amount of time after which the mobile app locks and requires the app user to reauthenticate. Valid values include:

- `Never`
- `One` (1 minute)
- `Five` (5 minutes)
- `Ten` (10 minutes)
- `Thirty` (30 minutes)
- `Sixty` (60 minutes)
- `OneTwenty` (120 minutes)
- `OneEighty` (180 minutes)
- `TwoForty` (240 minutes)


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 232652b0af3fcbd7a037e5793e0b8b2635199de9f4845bee152ffb3547b3a521
title: ObjectLinkingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-objectlinkingsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-objectlinkingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f8d2840a0282e2853684089dceb6771e6d8166f8fdba9f715e94e3e970bd079
products:
  - Salesforce Platform
---
# ObjectLinkingSettings

Represents the channel-object linking settings for an org.

**note:** As a beta feature, Channel-Object Linking is a preview and isn’t part of the “Services” under your Main Services Agreement with Salesforce. Use this feature at your sole discretion, and make your purchase decisions only on the basis of generally available products and features. Salesforce doesn’t guarantee general availability of this feature within any particular time frame or at all, and we can discontinue it at any time. This feature is for evaluation purposes only, not for production use. It’s offered as is and isn’t supported, and Salesforce has no liability for any harm or damage arising out of or in connection with it. All restrictions, Salesforce reservation of rights, obligations concerning the Services, and terms for related Non-Salesforce Applications and Content apply equally to your use of this feature. For information on enabling this feature, contact Salesforce.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ObjectLinkingSettings values are stored in the `ObjectLinking.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Beta.

ObjectLinkingSettings components are available in API version 47.0 and later.

## Fields

### enableObjectLinking

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Channel-Object Linking is enabled, allowing you to link channel interactions to objects such as Contacts. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an ObjectLinkingSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ObjectLinkingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableObjectLinking>true</enableObjectLinking>
</ObjectLinkingSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ObjectLinking</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```


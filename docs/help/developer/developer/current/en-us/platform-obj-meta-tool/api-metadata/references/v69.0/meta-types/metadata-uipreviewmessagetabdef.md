---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fbaa85b6dafc6254981d7a1c821b66f8108d2aa5f5afcb7c74bfa0802a36102
title: UiPreviewMessageTabDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-uipreviewmessagetabdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-uipreviewmessagetabdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b6f94aea59957ab80ae98502cafa3dc4507f9b498586d341040152ac1dbfc1b
products:
  - Salesforce Platform
---
# UiPreviewMessageTabDef

Represents the registration of a custom Marketing Cloud Preview and Test modal tab, created using custom Lightning web components. You can register and show multiple tabs in the Preview and Test experience.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UiPreviewMessageTabDef components have the suffix `.uiPreviewMessageTabDef` and are stored in the `uiPreviewMessageTabDef` folder.

## Version

Introduced in API version 63.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the configuration is protected (`true`) or not (`false`).

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### lightningComponentDef

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### supportedChannel

- **Type:** SupportedChannel (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

A string indicating the type of channel.

Values are:
- **Possible values:**
  - **Email**
  - **Sms**
  - **WhatsApp**

### tabName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The case-sensitive, user-defined label displayed as the name of the tab. Maximum length is 255 characters.

## Declarative Metadata Sample Definition

This example is a custom Lightning web component’s HTML file.

```
<template>
    <div>A custom tab</div>
    <div>Preview data</div>
    <div>{previewData}</div>
</template>
```

Here’s the component’s JavaScript file.

```
import { LightningElement, api } from "lwc";

export default class CustomTab extends LightningElement {
    @api previewData;
}
```

Here’s the component’s configuration file.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>63.0</apiVersion>
    <isExposed>true</isExposed>
    <capabilities>
        <capability>lightning__dynamicComponent</capability>
    </capabilities>
</LightningComponentBundle>
```

This example `package.xml` references the component’s definition.

```
<?xml version="1.0" encoding="UTF-8"?>

<UiPreviewMessageTabDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <isActive>true</isActive>
    <label>TestUiPreviewMessageTab</label>
    <lightningComponentDef>customTab</lightningComponentDef>
    <supportedChannel>Email</supportedChannel>
    <tabName>My Tab</tabName>
    <isProtected>false</isProtected>
</UiPreviewMessageTabDef>
```


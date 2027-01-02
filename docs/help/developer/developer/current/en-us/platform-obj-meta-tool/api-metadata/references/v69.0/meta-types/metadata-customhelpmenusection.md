---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 300618dbc0b01e0d63889e36dfb91ed84588f6e8960743cb39e1939b6ac9c1bf
title: CustomHelpMenuSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customhelpmenusection.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customhelpmenusection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae53c9ce32dd8ed7ee97eaf33dc877fe43b6257bf8aaf71dff77fbf66619b8cf
products:
  - Salesforce Platform
---

# CustomHelpMenuSection

Represents the section of the Lightning Experience help menu that the admin added to display custom, org-specific help resources for the org. The custom section contains help resources added by the admin.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CustomHelpMenuSection components have the suffix `.customHelpMenuSection` and are stored in the `customHelpMenuSections` folder.

## Version

Introduced in API version 45.0.

## Fields

### customHelpMenuItems

- **Type:** [CustomHelpMenuItem[]](#customhelpmenuitem-type)
- **Required:** No
- **Description:** Items included in the custom section. Specify up to 15 items.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the custom section. Only one custom section can be added to the Lightning Experience help menu. Specify up to 80 characters.

## CustomHelpMenuItem Type

### Fields

#### linkUrl

- **Type:** string
- **Required:** Yes

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** The display order of this component relative to sibling components. Lower values appear first.

## CustomHelpMenuItems Type

Items included in the custom section. Specify up to 15 items.

### Fields

#### linkURL

- **Type:** string
- **Required:** Yes
- **Description:** Required. The URL for the resource.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the resource. Specify up to 100 characters.

#### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required. The order of the item within the custom section. Valid values are `1` through `15`.

## Declarative Metadata Sample Definition

The following is an example of a CustomHelpMenuSection component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomHelpMenuSection xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>MyOrgCustomHelp</masterLabel>
    <customHelpMenuItems>
        <linkUrl>https://www.yourcompanyhelp.com/gettingstarted</linkUrl>
        <masterLabel>Getting Started</masterLabel>
        <sortOrder>1</sortOrder>
    </customHelpMenuItems>
    <customHelpMenuItems>
        <linkUrl>https://www.yourcompanyhelp.com/features</linkUrl>
        <masterLabel>Feature to Start Using Right Away</masterLabel>
        <sortOrder>2</sortOrder>
    </customHelpMenuItems>
    <customHelpMenuItems>
        <linkUrl>https://www.yourcompanyhelp.com/salestips</linkUrl>
        <masterLabel>Tips for Sales Team Members</masterLabel>
        <sortOrder>3</sortOrder>
    </customHelpMenuItems>
</CustomHelpMenuSection>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MyOrgCustomHelp</members>
        <name>CustomHelpMenuSection</name>
    </types>
    <version>45.0</version>
</Package>
```


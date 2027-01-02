---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07549dc1f6ed1084dae56480ad3a513ff8b2e8dcaf595c59b3c17d1d28478bdd
title: Letterhead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-letterhead.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-letterhead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4266fdccf76b027a9320778e648473df12916fc89ec7679376d0e584f55ed17
products:
  - Salesforce Platform
---

# Letterhead

Represents formatting options for the letterhead in an email template. A letterhead defines the logo, page color, and text settings for your HTML email templates. Use letterheads to ensure a consistent look and feel in your company’s emails.

For more information, see “Create Classic Letterheads for Email Templates” in the Salesforce online help.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix for letterheads is `.letter` and components are stored in the `letterhead` directory of the corresponding package directory.

## Version

Letterheads are available in API version 12.0 and later.

## Fields

### available

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this letterhead can be used (`true`) or not (`false`), for example, in an email template.

### backgroundColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The background color, in hexadecimal, for example `#FF6600`.

### bodyColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The body color in hexadecimal.

### bottomLine

- **Type:** [LetterheadLine](#letterheadline-type)
- **Required:** Yes
- **Description:** Required. The style for the bottom line. Valid style values include:
- **Possible values:**
  - **color** — . The color of the line in hexadecimal, as a string value.
  - **height** — . The height of the line, as an int value.

### description

- **Type:** string
- **Required:** No
- **Description:** Text description of how this letterhead differs from other letterheads.

### footer

- **Type:** [LetterheadHeaderFooter](#letterheadheaderfooter-type)
- **Required:** Yes
- **Description:** Required. The style for the footer.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The internal name of the letterhead, based on the `name`, but with white spaces and special characters escaped out for validity.

### header

- **Type:** [LetterheadHeaderFooter](#letterheadheaderfooter-type)
- **Required:** Yes
- **Description:** Required. The style for the header.

### middleLine

- **Type:** [LetterheadLine](#letterheadline-type)
- **Required:** Yes
- **Description:** Required. The style for the middle border line in your letterhead. Valid style values include:
- **Possible values:**
  - **color** — . The color of the line in hexadecimal, as a string value.
  - **height** — . The height of the line, as an int value.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the letterhead.

### topLine

- **Type:** [LetterheadLine](#letterheadline-type)
- **Required:** Yes
- **Description:** Required. The style for the top horizontal line below the header. Valid style values include:
- **Possible values:**
  - **color** — . The color of the line in hexadecimal, as a string value.
  - **height** — . The height of the line, as an int value.

## LetterheadHeaderFooter Type

LetterheadHeaderFooter represents the properties of a header or footer.

### Fields

#### backgroundColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. The background color of the header or footer in hexadecimal format.

#### height

- **Type:** int
- **Required:** Yes
- **Description:** Required. The height of the header or footer.

#### horizontalAlignment

- **Type:** LetterheadHorizontalAlignment (enumeration of type string)
- **Required:** No
- **Description:** The horizontal alignment of the header or footer.
- **Possible values:**
  - **None**
  - **Left**
  - **Center**
  - **Right**

#### logo

- **Type:** string
- **Required:** No
- **Description:** The logo which is a reference to a document, for example `MyFolder/MyDocument.gif`.

#### verticalAlignment

- **Type:** LetterheadVerticalAlignment (enumeration of type string)
- **Required:** No
- **Description:** The vertical alignment of the header or footer.
- **Possible values:**
  - **None**
  - **Top**
  - **Middle**
  - **Bottom**

## LetterheadLine Type

LetterheadLine represents the properties of a line.

### Fields

#### color

- **Type:** string
- **Required:** Yes
- **Description:** Required. The color of the line in hexadecimal format.

#### height

- **Type:** int
- **Required:** Yes
- **Description:** Required. The height of the line.

## Declarative Metadata Sample Definition

```
<?xml version="1.0" encoding="UTF-8"?>
<Letterhead xmlns="http://soap.sforce.com/2006/04/metadata">
    <available>true</available>
    <backgroundColor>#CCCCCC</backgroundColor>
    <bodyColor>#33FF33</bodyColor>
    <bottomLine>
        <color>#3333FF</color>
        <height>5</height>
    </bottomLine>
    <description>INITIAL</description>
    <footer>
        <backgroundColor>#FFFFFF</backgroundColor>
        <height>100</height>
        <horizontalAlignment>Left</horizontalAlignment>
        <verticalAlignment>Top</verticalAlignment>
    </footer>
    <header>
        <backgroundColor>#FFFFFF</backgroundColor>
        <height>100</height>
        <horizontalAlignment>Left</horizontalAlignment>
        <verticalAlignment>Top</verticalAlignment>
    </header>
    <middleLine>
        <color>#AAAAFF</color>
        <height>5</height>
    </middleLine>
    <name>SimpleLetterheadLabel</name>
    <topLine>
        <color>#FF99FF</color>
        <height>5</height>
    </topLine>
</Letterhead>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


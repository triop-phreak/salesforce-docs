---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ea6034ae2cd974a1fd324f857fbb374d6ca13e395c6ba1b5f2d60efbd313809
title: Scontrol
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-scontrol.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-scontrol.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5adca677c39fc9aa742b49c7541c98cce4c2c08794105885d853228d761811e1
products:
  - Salesforce Platform
---
# Scontrol

Deprecated. Represents an Scontrol component, corresponding to an s-control in the Salesforce user interface.

**important:** Visualforce pages supersede s-controls. Organizations that haven't previously used s-controls can’t create them. Existing s-controls are unaffected and can still be edited.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix is `.scf` for the s-control file. The accompanying metadata file is named `ScontrolName-meta.xml`.

Scontrol components are stored in the `scontrols` folder in the corresponding package directory.

## Version

Scontrols are available in API version 10.0 and later.

## Fields

### content

- **Type:** base64Binary
- **Required:** No
- **Description:** Content of the s-control. Base 64-encoded binary data. Before making an API call, client applications must encode the binary attachment data as base64. Upon receiving a response, client applications must decode the base64 data to binary. This conversion is handled for you by a SOAP client. This field is inherited from the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) component.

### contentSource

- **Type:** SControlContentSource (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Determines how you plan to use the s-control:
- **Possible values:**
  - **HTML** — Select this option if you want to enter the content for your s-control in `content`.
  - **URL** — Select this option if you want to enter the link or URL of an external website in `content`.
  - **Snippet** — Snippets are s-controls that are designed to be included in other s-controls. Select this option if you want to enter the content for your s-control snippet in `content`.

### description

- **Type:** string
- **Required:** No
- **Description:** Optional text that describes the s-control. This only displays to users with View All Data permission (administrator).

### encodingKey

- **Type:** Encoding (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The default encoding setting is Unicode: `UTF-8`. Change it if you’re passing information to a URL that requires data in a different format. This option is available when you select `URL` as the value for `contentSource`.

### fileContent

- **Type:** base64Binary
- **Required:** No
- **Description:** File contents displayed if you add this s-control to a custom link. The file can contain a Java applet, Active-X control, or any other type of content you want. This option only applies to s-controls with a value of `HTML` for `contentSource`.

### fileName

- **Type:** string
- **Required:** No
- **Description:** The unique name for the s-control. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field can’t be changed for components installed by a managed package. It’s only relevant if the `fileContent` field also has a value. This field is available in API version 14.0.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The s-control developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. If this field contained characters before version 14.0 that are no longer allowed, the characters were stripped out of this field, and the previous value of the field was saved in the name field. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name for the s-control. It must contain alphanumeric characters only and begin with a letter. For example `example_s_control`.

### supportsCaching

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the s-control supports caching (`true`) or not (`false`). Caching optimizes the page so that it remembers which s-controls are on the page when it reloads. This option only applies to HTML s-controls.

## Declarative Metadata Sample Definition

The following sample creates the `Myriad_Publishing.scf` s-control, which creates a link to the website specified in the s-control. The corresponding `Myriad_Publishing.scf-meta.xml` metadata file follows the s-control file.

`Myriad_Publishing.scf` file:

```
http://www.myriadpubs.com
```

`Myriad_Publishing.scf-meta.xml`:

```
<?xml version="1.0" encoding="UTF-8"?>
<Scontrol xmlns="http://soap.sforce.com/2006/04/metadata">
    <contentSource>URL</contentSource>
    <description>s-control to open Myriad Publishing website.</description>
    <encodingKey>UTF-8</encodingKey>
    <name>Myriad Publishing</name>
    <supportsCaching>true</supportsCaching>
</Scontrol>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


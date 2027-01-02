---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f4d5caad2a62fb888c2a52e72812b1062d2facd360cc7d7c0889a448fd03456
title: ApexComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-apexcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apexcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fee38ac6cf7c9bc63af016a6e84e1e6044e6923fe4426ed9d2baf2a5afd1566e
products:
  - Salesforce Platform
---

# ApexComponent

Represents a Visualforce component.

For more information, see Visualforce in Salesforce Help and StaticResource: MetadataWithContent

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix is `.component` for the page file. The accompanying metadata file is named `ComponentName-meta.xml`.

Visualforce components are stored in the `components` folder in the corresponding package directory.

## Version

Visualforce components are available in API version 12.0 and later.

## Fields

### apiVersion

- **Type:** double
- **Required:** No
- **Introduced:** API version 16.0
- **Description:** The API version for this Visualforce component. Every component has an API version specified at creation.

### content

- **Type:** base64Binary
- **Required:** No
- **Description:** The component content. Base 64-encoded binary data. Before making an API call, client applications must encode the binary attachment data as base64. Upon receiving a response, client applications must decode the base64 data to binary. This conversion is handled for you by a SOAP client. This field is inherited from the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) component.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of what the component does.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The component developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this component.

### packageVersions

- **Type:** [PackageVersion[]](./metadata-apexclass.md#packageversion-type)
- **Required:** No
- **Introduced:** API version 16.0
- **Description:** The list of installed managed package versions that are referenced by this Visualforce component.

Package components and Visualforce custom component are distinct concepts. A package is comprised of many elements, such as custom objects, Apex classes and triggers, and custom pages and components.

For more information about managed packages, see [Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev2gp.htm) in the Salesforce DX Developer Guide.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


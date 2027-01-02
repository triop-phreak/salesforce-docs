---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6290f442d8b1faf40958aa6d16461b466ba25a94af50524cd6494d21be62c874
title: StaticResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-staticresource.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-staticresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff360a1cf5220bd245f59087d8072050a33063a6c8bdb60197e574088cf65ff9
products:
  - Salesforce Platform
---
# StaticResource

Represents a static resource file, often a code library in a ZIP file. Static resources allow you to upload content that you can reference in a Visualforce page, including archives (such as .zip and .jar files), images, style sheets, JavaScript, and other files. Static resources can be used only within your Salesforce org, so you can’t host content here for other apps or websites.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix is `.resource` for the template file. The accompanying metadata file is named `resource-meta.xml`.

Static resource components are stored in the `staticresources` folder in the corresponding package directory.

## Version

Static resources are available in API version 12.0 and later.

## Fields

### cacheControl

- **Type:** StaticResourceCacheControl (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates whether the static resource is marked with a public caching tag so that a third-party delivery client can cache the content. This field is available in API version 14.0. The valid values are:

- Private
- Public

### content

- **Type:** base64Binary
- **Required:** No
- **Description:** The static resource content. Base 64-encoded binary data. Before making an API call, client applications must encode the binary attachment data as base64. Upon receiving a response, client applications must decode the base64 data to binary. This conversion is handled for you by a SOAP client. This field is inherited from the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) component.

### contentType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The content type of the file, for example text/plain.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the static resource.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The static resource name. The name can only contain characters, letters, and the underscore (_) character. The name must start with a letter, and can’t end with an underscore or contain two consecutive underscore characters.

Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, this field isn’t defined in the WSDL for this component. It must be specified when creating, updating, or deleting. See create() to see an example of this field specified for a call.

## Declarative Metadata Sample Definition

```
<?xml version="1.0" encoding="UTF-8"?>
<StaticResource xmlns="http://soap.sforce.com/2006/04/metadata">
    <contentType>text/plain</contentType>
    <description>Test Resource</description>
</StaticResource>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


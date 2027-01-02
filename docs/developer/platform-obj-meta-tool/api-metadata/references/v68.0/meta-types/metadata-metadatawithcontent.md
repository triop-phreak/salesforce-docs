---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e73e3e55d1a431b397811b9bf177996690da88087a5edb220d58b5851d0e772b
title: MetadataWithContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-metadatawithcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97646988796fdcae87708e4ab3c5cfef3508ae06143124a30cbcded0d9ea2abd
products:
  - Salesforce Platform
---
# MetadataWithContent

MetadataWithContent is the base type for all metadata types that contain content, such as documents or email templates. You can’t edit this object.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 14.0.

## Fields

### content

- **Type:** base64Binary
- **Required:** No
- **Description:** Base 64-encoded binary data. Before making an API call, client applications must encode the binary attachment data as base64. Upon receiving a response, client applications must decode the base64 data to binary. This conversion is handled for you by a SOAP client.

### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the component. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, this field isn’t defined in the WSDL for this component. It must be specified when creating, updating, or deleting. See create() to see an example of this field specified for a call.

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


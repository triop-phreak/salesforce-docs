---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f956b1c37a36c412aafaf9f5e37ad490a1cfe61a9497c07454c76c01f61b431
title: HomePageLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-homepagelayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-homepagelayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f110198ac6b82b6265ea1847dc909fc2db715b221fe9a68b83acf5ebd0d3d29
products:
  - Salesforce Platform
---
# HomePageLayout

Represents the metadata associated with a home page layout. You can customize home page layouts and assign the layouts to users based on their user profile.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Home page layouts are stored in the `homePageLayouts` directory of the corresponding package directory. The extension is `.homePageLayout`.

## Version

Home page components are available in API version 12.0 and later. This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type and inherits its `fullName` field.

## Fields

### fullName

- **Type:** string
- **Required:** No
- **Description:** The name can only contain characters, letters, and the underscore (_) character. The name must start with a letter, and can’t end with an underscore or contain two consecutive underscore characters.

Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component, this field isn’t defined in the WSDL for this component. It must be specified when creating, updating, or deleting. See create() to see an example of this field specified for a call.

### narrowComponents

- **Type:** string[]
- **Required:** No
- **Description:** The list of elements in the narrow column on the left side of the home page.

### wideComponents

- **Type:** string[]
- **Required:** No
- **Description:** The list of elements in the wide column on the right side of the home page.

## Declarative Metadata Sample Definition

The following is the definition of a home page layout. See Declarative Metadata Sample Definition and Declarative Metadata Sample Definition for related samples.

```
<?xml version="1.0" encoding="UTF-8"?>
<HomePageLayout xmlns="http://soap.sforce.com/2006/04/metadata">
    <narrowComponents>google</narrowComponents>
</HomePageLayout>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


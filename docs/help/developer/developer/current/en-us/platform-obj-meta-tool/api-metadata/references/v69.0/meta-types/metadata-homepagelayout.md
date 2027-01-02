---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ab4acc296f268f4387f33269e825f7a34d5f1747cc44ab2829d4ad0c8134175
title: HomePageLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-homepagelayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-homepagelayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c182a3349cad475cd2d4cb823e3609299771f5c80bc685089048e527239b2195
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


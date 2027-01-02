---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee2d43daf250687e5c7c115b28ad176e1a2926960835be0587e33aaf6efcf254
title: ApexPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-apexpage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apexpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bce87fe1c1a551889e8c056949e3fa547554ab5b92260121f2b0e55476b282fb
products:
  - Salesforce Platform
---

# ApexPage

Represents a Visualforce page.

For more information, see Visualforce in Salesforce Help.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix is `.page` for the page file. The accompanying metadata file is named `PageName-meta.xml`.

Visualforce pages are stored in the `pages` folder in the corresponding package directory.

## Version

Visualforce pages are available in API version 11.0 and later.

## Fields

### apiVersion

- **Type:** double
- **Required:** Yes
- **Introduced:** API version 15.0
- **Description:** Required. The API version for this page. Every page has an API version specified at creation. If you set this field to a number lower than 15.0, it’s changed to 15.0.

### availableInTouch

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** Indicates if Visualforce tabs associated with the Visualforce page can be used in the Salesforce mobile app. (Use of this field for Salesforce Touch is deprecated.). Standard object tabs that are overridden with a Visualforce page aren’t supported in the Salesforce mobile app, even if you set this field for the page. The default page for the object is displayed instead of the Visualforce page.

### confirmationTokenRequired

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 28.0
- **Description:** Indicates whether `GET` requests for the page require a CSRF confirmation token. If you change this field’s value from `false` to `true`, links to the page require a CSRF token to be added to them, or the page is inaccessible.

### content

- **Type:** base64Binary
- **Required:** No
- **Description:** The page content. Base 64-encoded binary data. Before making an API call, client applications must encode the binary attachment data as base64. Upon receiving a response, client applications must decode the base64 data to binary. This conversion is handled for you by a SOAP client. This field is inherited from the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) component.

### description

- **Type:** string
- **Required:** No
- **Description:** A description of what the page does.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The page developer name used as a unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this page.

### packageVersions

- **Type:** [PackageVersion[]](./metadata-apexclass.md#packageversion-type)
- **Required:** No
- **Introduced:** API version 16.0
- **Description:** The list of installed managed package versions that are referenced by this Visualforce page.

For more information about managed packages, see [Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev2gp.htm) in the Salesforce DX Developer Guide.

## Declarative Metadata Sample Definition

The following sample creates the `MyPage.page` page, and the corresponding `MyPage.page-meta.xml` metadata file.

`SampleApexPage.page` file:

```
<apex:page>
<h1>Congratulations</h1>
This is your new Page.
</apex:page>
```

`SampleApexPage.page-meta.xml`:

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexPage xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>This is a sample Visualforce page.</description>
    <label>SampleApexPage</label>
</ApexPage>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


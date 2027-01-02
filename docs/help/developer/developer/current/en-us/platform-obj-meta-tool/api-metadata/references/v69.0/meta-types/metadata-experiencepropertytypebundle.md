---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fc9f6980a5a1d62f7029cc574a4a285091bc0a3068ca5bee0bd254ac5431dcb
title: ExperiencePropertyTypeBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-experiencepropertytypebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-experiencepropertytypebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fcd9db58e7dc5b2c8f07ce007410a2d175efe5c3c6283e37bcafe75738acc90
products:
  - Salesforce Platform
---

# ExperiencePropertyTypeBundle

Represents a property type. Replaced in Spring ’26 by the updated LightningPropertyType. When you create a custom property type for a Lightning web component, use LightningPropertyType instead, and deploy that bundle to your org.

**note:** This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

To create a custom property type, see [LightningPropertyType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningtypebundle.md).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExperiencePropertyTypeBundle components are stored in the experiencePropertyTypeBundles folder. Here’s an example of how the folder is structured.

```
+--myMetadataPackage
    +--experiencePropertyTypeBundles (1)
        +--addressProperty (2)
            +--schema.json (3)
            +--design.json (4)
```

- In the experiencePropertyTypeBundles folder (1) is a folder for each custom property type.
- Each custom property type folder is named in the format propertyTypeName. In this example (2), the name is addressProperty.
- Each propertyTypeName folder contains a JSON file or files that define the property type.
  - A `schema.json` file (3), which is a JSON schema that drives the property type validation
  - An optional `design.json` file (4), which provides the user experience and property editor information for that property type

## Version

Beta.

ExperiencePropertyTypeBundle components are available in API version 58.0 and later.

## Special Access Rules

The ExperiencePropertyTypeBundle metadata type is available only for use with Lightning web components on LWR sites.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Explanatory text about the property type.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for ExperiencePropertyTypeBundle, which is defined when the ExperiencePropertyTypeBundle is created.

### resources

- **Type:** [ExperiencePropertyTypeBundleResource[]](#experiencepropertytypebundleresource-type)
- **Required:** No
- **Description:** A list of source files in the experiencePropertyTypeBundles folder.

## ExperiencePropertyTypeBundleResource Type

Represents a resource inside ExperiencePropertyTypeBundle.

### Fields

#### fileName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The file name of the resource.

#### filePath

- **Type:** string
- **Required:** Yes
- **Description:** Required. The file path of the resource.

#### source

- **Type:** base64Binary
- **Required:** Yes
- **Description:** Required. The content of the resource.

## Declarative Metadata Sample Definition

This `package.xml` file retrieves all the ExperiencePropertyTypeBundle components in an org.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExperiencePropertyTypeBundle</name>
    </types>
    <version>58.0</version>
</Package>
```

In the retrieved `.zip` file, each property type is nested under an experiencePropertyTypeBundles folder.

This example shows the directory structure in the `.zip` file of a property type named addressProperty.

```
experiencePropertyTypeBundles
    addressProperty
        schema.json
        design.json
```

Here are the contents of the files in the addressProperty directory. The addressProperty is a complex type that includes subproperties for firstName, lastName, address, city, state, and postal code. Each subproperty is a primitive type.

Contents of `schema.json`:

```
{
 "title": "Simple Address Type",
 "lightning:type": "lightning__objectType",
 "properties": {
   "firstName": {
     "lightning:type": "lightning__textType",
     "title": "First Name"
   },
   "lastName": {
     "lightning:type": "lightning__textType",
     "title": "Last Name"
   },
   "address": {
     "lightning:type": "lightning__textType",
     "title": "Address Line 1"
   },
   "city": {
     "lightning:type": "lightning__textType",
     "title": "City"
   },
   "state": {
     "lightning:type": "lightning__textType",
     "title": "State"
   },
   "postalCode": {
     "lightning:type": "lightning__numberType",
     "title": "Postal Code"
   }
 },
 "required": ["firstName", "lastName"]
}
```

Contents of `design.json` (an optional file):

```
{
 "definition": "lightning/tabsetLayout",
 "children": [
   {
     "definition": "lightning/tabLayout",
     “attributes”: {
        “label”: “First Tab”
     },
     “children”: [
       {
         "definition": "lightning/propertyLayout",
         "attributes": {
           "property": "aProperty"
         }
       },
       {
         "definition": "lightning/propertyLayout",
         "attributes": {
           "property": "bProperty"
         }
       },
    ]
   },
     {
     "definition": "lightning/tabLayout",
     “attributes”: {
        “label”: “Second Tab”
     },
     “children”: [
       {
         "definition": "lightning/propertyLayout",
         "attributes": {
           "property": "cProperty"
         }
       },
     ]
   },
 ]
}
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


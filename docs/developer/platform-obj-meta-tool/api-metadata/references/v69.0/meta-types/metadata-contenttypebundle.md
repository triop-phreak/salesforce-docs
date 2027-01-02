---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11f9ad9c082b7d0a74b7b74bc0be3695f1afb4453f79064e993516f3da815e73
title: ContentTypeBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-contenttypebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-contenttypebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1b00c2ae531e1c906903096afc21a9018905d3609a5c70c1350d38cedca3024
products:
  - Salesforce Platform
---

# ContentTypeBundle

Represents the definition of enhanced custom content types for use with enhanced CMS workspaces. When you create an enhanced custom content type, deploy this bundle to your org. Enhanced custom content types are displayed as forms with defined fields. When deployed, enhanced custom content types are available for use with enhanced LWR site channels. To use enhanced custom content types with Aura and non-enhanced LWR site channels, use enhanced CMS workspaces resources.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) type and inherits its `fullName` field.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ContentTypeBundle components are stored in the `contentTypes` folder. Here’s an example of how the folder is structured.

```
+--myMetadataPackage
    +--contentTypes (1)
        +--bbHost (2)
           +--schema.json (3)
```

- The contentTypes folder (1) contains a folder for each enhanced custom content type.
- Each enhanced custom content type folder is named in the format `contentTypeName`. In this example (2), the name is `bbHost`.
- Each contentTypeName folder contains a JSON file, `schema.json` (3), that defines the enhanced custom content type. The JSON file contains a title and one or more Lightning property types. Use this file to edit the properties of the enhanced custom content type on your local machine or scratch org and then deploy it.

## Version

ContentTypeBundle components are available in version 64.0 and later.

## Special Access Rules

ContentTypeBundle is available only when Salesforce CMS and digital experiences are enabled for your org.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Explanatory text about the content type.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### resources

- **Type:** [ContentTypeBundleResource[]](#contenttypebundleresource-type)
- **Required:** No
- **Description:** A list of source files in the ContentTypeBundle folder.

## ContentTypeBundleResource Type

Represents the resource file inside the ContentTypeBundle.

### Fields

#### fileName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### filePath

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### fileType

- **Type:** string
- **Required:** Yes

#### source

- **Type:** base64Binary
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

This `package.xml` retrieves all of the ContentTypeBundle components in an org.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ContentTypeBundle</name>
    </types>
    <version>64.0</version>
</Package>
```

In the retrieved `.zip` file, each enhanced custom content type is nested under a contentTypes folder.

This example shows the directory structure in the `.zip` file of an enhanced custom content type. The enhaced custom content type is named bbHost and in this example it represents the profile of a bed and breakfast host.

```
contentTypes
    bbHost
        schema.json
```

Here are the example contents of the `schema.json` file in the contentTypes directory. The bbHost is a complex type that includes subproperties for `fullName`, `aboutMe`, `interests`, `profilePicture`, `dateOfBirth`, `lastModified`, `personalWebsite`, `hostIdentityVerified`, `hostingExperienceInYears`, `rating`, `residenceCountry`, and `preferredModeOfContact`. Each subproperty is a primitive type. The subproperty types included in the `schema.json` file are completely configurable and must include a `lightning:type` for each property.

```
{
  "title": "Bed & Breakfast Host",
  "description": "Schema for capturing B&B host details",
  "lightning:type": "lightning__objectType",
  "lightning:mixinTypes": {
    "sfdc_cms:metadataContent": {}
  },
  "properties": {
    "fullName": {
      "title": "Full Name",
      "lightning:type": "lightning__textType",
      "lightning:textIndexed": true,
      "minLength": 5,
      "maxLength": 50,
      "lightning:uiOptions": {
        "placeholderText": "Enter your full name (e.g., John Doe)"
      },
      "lightning:localizable": false
    },
    "aboutMe": {
      "title": "About Me",
      "lightning:type": "lightning__richTextType",
      "minLength": 10,
      "maxLength": 3000,
      "lightning:textIndexed": false,
      "lightning:uiOptions": {
        "placeholderText": "Write something about yourself"
      },
      "lightning:localizable": true
    },
    "interests": {
      "title": "Interests and Hobbies",
      "lightning:type": "lightning__multilineTextType",
      "lightning:textIndexed": true,
      "minLength": 10,
      "maxLength": 500,
      "lightning:uiOptions": {
        "placeholderText": "Summarize your interests and hobbies in a few lines"
      },
      "lightning:localizable": true
    },
    "profilePicture": {
      "title": "Profile Picture",
      "lightning:type": "lightning__imageType",
      "lightning:uiOptions": {
        "placeholderText": "Upload a professional headshot"
      },
      "lightning:localizable": false
    },
    "dateOfBirth": {
      "title": "Date of Birth",
      "lightning:type": "lightning__dateType",
      "lightning:localizable": true,
      "lightning:uiOptions": {
        "placeholderText": "Select your date of birth"
      }
    },
    "lastModified": {
      "title": "Last Profile Update",
      "lightning:type": "lightning__dateTimeType",
      "lightning:localizable": false,
      "lightning:uiOptions": {
        "placeholderText": "Auto-filled on profile update"
      }
    },
    "personalWebsite": {
      "title": "Personal Website",
      "lightning:type": "lightning__urlType",
      "lightning:localizable": false,
      "lightning:uiOptions": {
        "placeholderText": "https://yourwebsite.com"
      }
    },
    "hostIdentityVerified": {
      "title": "Host Identity Verified",
      "lightning:type": "lightning__booleanType",
      "lightning:uiOptions": {
        "placeholderText": "Check if host identity is verified"
      }
    },
    "hostingExperienceInYears": {
      "title": "Years of Experience hosting B&B",
      "lightning:type": "lightning__integerType",
      "minimum": 0,
      "maximum": 50,
      "lightning:localizable": false,
      "lightning:uiOptions": {
        "placeholderText": "Enter total years of experience being a B&B host"
      }
    },
    "rating": {
      "title": "Rating",
      "lightning:type": "lightning__numberType",
      "minimum": 0.0,
      "maximum": 5.0,
      "lightning:localizable": false,
      "lightning:uiOptions": {
        "placeholderText": "e.g., 4.5"
      }
    },
    "residenceCountry": {
      "title": "Country of Residence",
      "lightning:type": "lightning__textType",
      "const": ["India"]
    },
    "preferredModeOfContact": {
      "title": "Preferred Mode of Contact",
      "lightning:type": "lightning__textType",
      "enum": ["email", "SMS", "phone"],
      "lightning:uiOptions": {
        "placeholderText": "Choose your preferred mode of contact"
      }
    }
  },
  "required": ["fullName", "hostIdentityVerified"]
```

## Usage

For each custom content type that you create, you must also create a CMS content page created in the enhanced LWR, LWR, or Aura site that displays the content. Each content page serves as the detail page for all content of a single content type. See [Create Custom Site Pages with Experience Builder](https://help.salesforce.com/articleView?id=community_builder_create_page.htm).

To use enhanced custom content types with Aura and non-enhanced LWR site channels, use the enhanced CMS workspaces resources for [CMS Delivery Contents](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_delivery_contents.htm) and [CMS Delivery Content](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_cms_delivery_content.htm).

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving with the Zip ](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


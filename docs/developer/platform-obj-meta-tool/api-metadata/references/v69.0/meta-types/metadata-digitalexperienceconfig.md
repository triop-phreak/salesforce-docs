---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a58a886c3767ddb3fac171763f21cd2a66ef06ebe955e99adce24ed32c7bec92
title: DigitalExperienceConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-digitalexperienceconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-digitalexperienceconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ee21c9103d600c9a02bb5b33eda238bc036b92dd3801312e9a0e41f0db2bc78
products:
  - Salesforce Platform
---

# DigitalExperienceConfig

Represents details for your organization’s workspaces, such as the site label, site URL path prefix, and workspace type.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DigitalExperienceConfig components have the suffix `.digitalExperienceConfig` and are stored in the `digitalExperienceConfigs` folder.

## Version

Introduced in API version 56.0.

## Special Access Rules

You can use DigitalExperienceConfig for enhanced LWR sites created after the Winter ’23 release.

## Fields

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### site

- **Type:** [Site](#site-type)
- **Required:** Yes
- **Description:** Required.

### space

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## Site Type

Represents site-related information, such as the URL path prefix.

### Fields

#### urlPathPrefix

- **Type:** string
- **Required:** No
- **Description:** The first part of the path on the site's URL that distinguishes this site from other sites. For example, if your site URL is `MyDomainName`.my.site.com/partners, then partners is the `urlPathPrefix`.

## Declarative Metadata Sample Definition

The following is an example of a DigitalExperienceConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DigitalExperienceConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Capricorn_Coffee</label>
    <site>
        <urlPathPrefix>CapricornCoffee</urlPathPrefix>
    </site>
    <space>site/Capricorn_Coffee1</space>
</DigitalExperienceConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Capricorn_Coffee1</members>
        <name>DigitalExperienceConfig</name>
    </types>
    <version>56.0</version>
</Package>
```

## Usage

To retrieve and deploy DigitalExperienceConfig, use legacy sfdx commands.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


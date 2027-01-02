---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7527719c8ff8c7f3c755dbc47760070b7223a91869d2b08e7cb8df02477504bb
title: SiteDotCom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-sitedotcom.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sitedotcom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c44357aa4fc4b59a1d7e8e5d81b69b9c87131c502b9c1966b32ccfd5e750139
products:
  - Salesforce Platform
---
# SiteDotCom

Represents a site for deployment.

SiteDotCom extends the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) type and inherits its `fullName` and `content` fields.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

SiteDotCom components are stored in the `siteDotComSites` directory of the corresponding package directory.

The file name for the metadata `.xml` file is `[sitename]1.site-meta.xml`. The file name for the site file is `[sitename]1.site`.

When a Lightning site is created, two sites are made behind the scenes: CustomSite (of type ChatterNetwork) and SiteDotComSite (of type ChatterNetworkPicasso). These sites are named, respectively, *<site_name>* and *<site_name>1*. The corresponding MDAPI file names are `*<site_name>.*site-meta.xml `and `*<site_name>*1.site-meta.xml`. 1 is appended to the SiteDotComSite type to keep the name unique from the corresponding CustomSite site.

**note:** There is a file size limitation when using the Metadata API to deploy a site from sandbox to production. The assets in the `.site` file can't be larger than 40 MB. The site gets created, but the assets show in the new site as broken. To fix the assets, export the assets from the sandbox environment separately and then import them into your new site.

## Version

`SiteDotCom` components are available in API version 30.0 and later.

## Fields

### label

- **Type:** string
- **Required:** Yes
- **Description:** The name of the site that you’re deploying.

### siteType

- **Type:** SiteType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Identifies whether the site is a `ChatterNetworkPicasso` site for Experience Cloud Sites, or a `Siteforce` site for Site.com sites.

## Declarative Metadata Sample Definition

Here are two examples of a SiteDotCom XML definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<SiteDotCom xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>testsite</label>
    <siteType>Siteforce</siteType>
</SiteDotCom>


<?xml version="1.0" encoding="UTF-8"?>
<SiteDotCom xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>testCommunity</label>
    <siteType>ChatterNetworkPicasso</siteType>
</SiteDotCom>
```

## Usage

You can only deploy a `.site` file retrieved in Summer ’19 or later. Older files aren’t supported.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ca2f138afc0d9486286a2fd634d8762c2f9cb3b090064b79c0b91c785ffd1c1
title: EclairGeoData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-eclairgeodata.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-eclairgeodata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3edcc2b08eb0279b3b718350a44d59fbc45d5e6776d6e1e66e1801060fbf66f3
products:
  - Salesforce Platform
---

# EclairGeoData

Represents an Analytics custom map chart. Custom maps are user-defined maps that are uploaded to Analytics and are used just as standard maps are. Custom maps are accessed in Analytics from the list of maps available with the map chart type.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

EclairGeoData components have the suffix `geodata` and are stored in the `eclair` folder.

## Version

Introduced in API version 39.0.

## Fields

### maps

- **Type:** [EclairMap[]](#eclairmap-type)
- **Required:** No
- **Description:** A list of EclairMap objects. Each EclairMap object specifies the bounding box (if any) and the map name that appears in the user interface.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for this object. This display value is the internal label that is not translated.

## EclairMap Type

### Fields

#### boundingBoxBottom

- **Type:** double
- **Required:** No
- **Description:** When bounding-box coordinates are used, this contains the bottom coordinate.

#### boundingBoxLeft

- **Type:** double
- **Required:** No
- **Description:** When bounding-box coordinates are used, this contains the left side coordinate.

#### boundingBoxRight

- **Type:** double
- **Required:** No
- **Description:** When bounding-box coordinates are used, this contains the right side coordinate.

#### boundingBoxTop

- **Type:** double
- **Required:** No
- **Description:** When bounding-box coordinates are used, this contains the top coordinate.

#### mapLabel

- **Type:** string
- **Required:** No
- **Description:** Required. The user-interface name of the map. This name appears in the maps list for the map chart in Analytics.

#### mapName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for this object. This display value is the internal label that is not translated.

#### projection

- **Type:** string
- **Required:** Yes
- **Description:** Required. The type of map projection used to create the map. Valid values are:

- Equirectangular
- Mercator
- AlbersUSA

## Declarative Metadata Sample Definition

The following is an example of an EclairGeoData component:

```
          <EclairGeoData xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
            <content xsi:nil="true"/>            
            <maps>              
              <boundingBoxBottom>0.0</boundingBoxBottom>              
              <boundingBoxLeft>100.0</boundingBoxLeft>              
              <boundingBoxRight>100.0</boundingBoxRight>              
              <boundingBoxTop>0.0</boundingBoxTop>              
              <mapLabel>WorldMap0 Label</mapLabel>              
              <mapName>WorldMap0</mapName>              
              <projection>Equirectangular</projection>
            </maps>
            <maps>
              <boundingBoxBottom>1.0</boundingBoxBottom>
              <boundingBoxLeft>101.0</boundingBoxLeft>
              <boundingBoxRight>101.0</boundingBoxRight>
              <boundingBoxTop>1.0</boundingBoxTop>
              <mapLabel>WorldMap1 Label</mapLabel>
              <mapName>WorldMap1</mapName>
              <projection>Mercator</projection>
            </maps>
            <masterLabel>WorldMapGeoDataToCreate Label</masterLabel>
          </EclairGeoData>
```

The following is an example `package.xml` that references the previous definition.

```
        <?xml version="1.0" encoding="UTF-8"?>
        <Package xmlns="http://soap.sforce.com/2006/04/metadata">
          <types>
            <members>*</members>
            <name>EclairGeoData</name>
          </types>
          <version>39.0</version>
        </Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


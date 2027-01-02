---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bbbf427cbd61b2c998b975286324eb4c2128e29018b664e413a12e9468ff51d
title: ManagedTopics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-managedtopics.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-managedtopics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6fa727700f5a17c4b2559141269f2fea660631e736722e4f765344fed33f4ac
products:
  - Salesforce Platform
---
# ManagedTopics

Represents navigational and featured topics managed in an Experience Cloud site.

**note:** The related Experience Cloud site must exist before you deploy managed topics. (This occurs automatically when deploying an entire org.)

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Components have the suffix managedTopics and are stored in the managedTopics folder. In that folder, you find separate files for each Experience Cloud site (for example, `SiteNameA.managedTopics` and `SiteNameB.managedTopics`).

## Version

Introduced in API version 32.0.

## Fields

### managedTopic

- **Type:** [ManagedTopic[]](#managedtopic-type)
- **Required:** No
- **Description:** Represents a specific navigational or featured topic.

## ManagedTopic Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### managedTopicType

- **Type:** string
- **Required:** Yes
- **Description:** The topic type: “Navigational” or “Featured”

#### name

- **Type:** string
- **Required:** Yes
- **Description:** The topic name.

#### parentName

- **Type:** string
- **Required:** Yes
- **Description:** The name of a parent topic for which this topic is a child. Child topics are accessible from the subtopics section of the parent topic page and their feeds are added to the parent topic feed.

Only navigational topics support parent-child relationships.

#### position

- **Type:** int
- **Required:** Yes
- **Description:** The placement of this topic relative to others of the same type. The results differ depending on topic type:

- For top-level navigational topics, `position` arranges the Topics menu in the Experience Cloud site.
- For child navigational topics, it arranges sibling topics in the subtopics section.
- For featured topics, it arranges topic thumbnail images on the Experience Cloud site home page.

Enter a number between 0 and 24. (The maximum amount of navigational or featured topics is 25.)

#### topicDescription

- **Type:** string
- **Required:** Yes
- **Description:** An optional description of topic contents. This field is accessible only via the API; there is no corollary in the user interface.

## Declarative Metadata Sample Definition

The following example retrieves or deploys managed topics for all sites:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ManagedTopics</name>
    </types>
    <version>32.0</version>
</Package>
```

The following example shows a package.xml file referencing the ManagedTopics component:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SiteName</members>
        <name>ManagedTopics</name>
    </types>
    <version>32.0</version>
</Package>
```

The following example shows the ManagedTopics component itself:

```
<?xml version="1.0" encoding="UTF-8"?>
<ManagedTopics>
    <ManagedTopic>
        <name>Running</name>
        <managedTopicType>Navigational</managedTopicType>
        <topicDescription>Training advice</topicDescription>
        <parentName></parentName>
        <position>0</position>
    </ManagedTopic>
    <ManagedTopic>
        <name>Hiking</name>
        <managedTopicType>Navigational</managedTopicType>
        <topicDescription>Routes and gear</topicDescription>
        <parentName></parentName>
        <position>1</position>
    </ManagedTopic>
        <ManagedTopic>
            <name>Trails</name>
            <managedTopicType>Navigational</managedTopicType>
            <topicDescription>Maps for local favorites</topicDescription>
            <parentName>Hiking</parentName>
            <position>0</position>
        </ManagedTopic>
        <ManagedTopic>
            <name>Backpacks</name>
            <managedTopicType>Navigational</managedTopicType>
            <topicDescription>Recommended models</topicDescription>
            <parentName>Hiking</parentName>
            <position>1</position>
        </ManagedTopic>
    <ManagedTopic>
        <name>Footwear</name>
        <managedTopicType>Featured</managedTopicType>
        <topicDescription>Suggested types for each sport</topicDescription>
        <parentName></parentName>
        <position>0</position>
    </ManagedTopic>
    <ManagedTopic>
        <name>Conditioning</name>
        <managedTopicType>Featured</managedTopicType>
        <topicDescription>How to get fit for any activity</topicDescription>
        <parentName></parentName>
        <position>1</position>
    </ManagedTopic>
</ManagedTopics>
```

## Usage

Managed topic images that are uploaded in API version 50.0 and later are stored as asset files. To migrate managed topic images that are uploaded in API version 50.0 and later, use the ContentAsset metadata type. To migrate managed topic images that were uploaded in API version 49.0 and earlier, use the Document metadata type.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


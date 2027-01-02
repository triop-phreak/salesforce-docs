---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb07553d40ccacbb4565594f25a83d8f0061f61bc6e1457faaf093b95827931f
title: CustomFeedFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customfeedfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfeedfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1728eaf8da4695b3761327b1289ae54946474c73ee4919cdc1b3014b95f7da2b
products:
  - Salesforce Platform
---

# CustomFeedFilter

Represents a custom feed filter that limits the feed view to feeds from the Cases object. The custom feed filter shows only feed items that satisfy the criteria specified in the CustomFeedFilter definition.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CustomFeedFilter components have the suffix `.feedFilter` and are stored in the `feedFilters` folder.

## Version

Introduced in API version 35.0.

## Fields

### criteria

- **Type:** [FeedFilterCriterion[]](#feedfiltercriterion-type)
- **Required:** No
- **Description:** The criterion that defines which feed items are shown when the filter is applied. The feed filter displays all feed items that satisfy the criteria.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the custom feed filter. For example, specify what feed items that filter shows.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value. It currently has no impact.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API label of the custom feed filter.

## FeedFilterCriterion Type

Represents the conditions that a feed item must satisfy to be displayed when a feed filter is applied.

### Fields

#### feedItemType

- **Type:** FeedItemType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of feed items that the filter shows.

The feed item type can be one of the following values:

- AttachArticleEvent
- CallLogPost
- CanvasPost
- CaseCommentPost
- ChangeStatusPost
- ChatTranscriptPost
- ContentPost
- CreateRecordEvent
- EmailMessageEvent
- LinkPost
- MilestoneEvent
- QuestionPost
- PollPost
- ReplyPost
- SocialPost
- TextPost

#### feedItemVisibility

- **Type:** FeedItemVisibility (enumeration of type string)
- **Required:** No
- **Description:** The visibility of feed items that the filter shows. For example, you can show only poll posts that are visible internally.

Valid values are:

- AllUsers
- InternalUsers

#### relatedSObjectType

- **Type:** string
- **Required:** No
- **Description:** The API name of the object that the feed item refers to. This field is typically used with the CreateRecordEvent feed item type.

For example, a feed filter can show CreateRecordEvent feed items for the Cases object.

## Declarative Metadata Sample Definition

The following is an example of a [CustomFeedFilter](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfeedfilter.md) component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomFeedFilter xmlns="http://soap.sforce.com/2006/04/metadata">
    <criteria>
        <feedItemType>CreateRecordEvent</feedItemType>
        <relatedSObjectType>MyCO01__c</relatedSObjectType>
    </criteria>
    <criteria>
        <feedItemType>CreateRecordEvent</feedItemType>
        <relatedSObjectType>Case</relatedSObjectType>
    </criteria>
    <criteria>
        <feedItemType>PollPost</feedItemType>
        <feedItemVisibility>InternalUsers</feedItemVisibility>
    </criteria>
    <label>Sample Custom Feed Filter</label>
</CustomFeedFilter>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>myCaseFeedFilter</members>
        <name>CustomFeedFilter</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


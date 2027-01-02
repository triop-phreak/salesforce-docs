---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11e0f2d35fc49d0254aab0d8d9a103bea13f93377d0c9ef6db130f5dc5f74ee2
title: DiscoveryStory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-discoverystory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-discoverystory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8dc09ee52583ada6ff8644f069a4709dd7de18ae450f12abb70df45827af700
products:
  - Salesforce Platform
---

# DiscoveryStory

Represents the metadata associated with a story used in Einstein Discovery.

A story defines the data and analytical settings that Einstein Discovery uses to generate insights and build predictive models. Story settings include the outcome variable, whether to maximize or minimize the outcome variable, the data to analyze in a CRM Analytics dataset, and other preferences. Story settings tell Einstein Discovery how to conduct the analysis and communicate its results. In Package Manager, this type is listed as "Discovery Story".

**note:** Write operations for DiscoveryStory objects are generally not supported.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

A DiscoveryStory is stored in the `discovery` folder. DiscoveryStory have two files:

- file with `.story` suffix contains the story’s actual data
- file named `*ModelName*.story-meta.xml` suffix contains the story’s metadata

Here is a sample `package.xml` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Subscriber_Changes</members>
        <name>DiscoveryStory</name>
    </types>
    <version>55.0</version>
</Package>
```

## Version

DiscoveryStorys are available in API version 54.0 and later.

## Fields

### application

- **Type:** string
- **Required:** Yes
- **Description:** Required. The CRM Analytics app the story is associated with.

### autopilot

- **Type:** DiscoveryStoryAutopilotStatus (enumeration of type string)
- **Required:** No
- **Description:** Optional. The autopilot status for the story. One of the following strings:
- **Possible values:**
  - **Enabled**
  - **Disabled**

### classificationThreshold

- **Type:** double
- **Required:** No
- **Description:** Optional. The threshold for classification predictions for the story.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The story label. If you package a story, this label appears in Package Manager.

### outcome

- **Type:** [DiscoveryStoryOutcome](#discoverystoryoutcome-type)
- **Required:** Yes
- **Description:** Required. The selected outcome of the story.

### sourceContainer

- **Type:** string
- **Required:** Yes
- **Description:** Required. The source ID for the story.

### sourceType

- **Type:** DiscoveryStorySourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The source type of the story. One of the following strings:
- **Possible values:**
  - **AnalyticsDataset**
  - **LiveDataset**
  - **Report**

### validationContainer

- **Type:** string
- **Required:** No
- **Description:** Optional. The validation ID for the story.

## DiscoveryStoryOutcome Type

Represents the selected outcome of the generated story.

### Fields

#### failureValue

- **Type:** string
- **Required:** No
- **Description:** Optional. The value if the story failed.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field configuration for the story.

#### goal

- **Type:** DiscoveryStoryOutcomeGoal (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The story outcome goal. One of the following strings:
- **Possible values:**
  - **Maximize**
  - **Minimize**
  - **None**

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The story outcome label.

#### successValue

- **Type:** string
- **Required:** No
- **Description:** Optional. The value if the story succeeded.

#### type

- **Type:** DiscoveryStoryOutcomeType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The story outcome type. One of the following strings:
- **Possible values:**
  - **Categorical**
  - **Count**
  - **Number**
  - **Text**

## Declarative Metadata Sample Definitions

Here is a sample DiscoveryStory:

```
<?xml version="1.0" encoding="UTF-8"?>
<DiscoverStory xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <application>MyStoryApp</application>
    <autopilot>Enabled</autopilot>
    <classificationThreshold>0.7383</classificationThreshold>
    <label>SubscriberChanges</label>
    <outcome>
        <field>Subscriber</field>
        <goal>Minimize</goal>
        <label>SubscriberChangeOutcome</label>
        <successValue>Success</successValue>
        <type>Numerical</type>
    </outcome>
    <sourceContainer>01X00000000xxxx1AB</sourceContainer>
    <sourceType>AnalyticsDataset</sourceType>
</DiscoveryStory>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


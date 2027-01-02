---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a29537028086c68ea039bcad71af12dbdcc3f1d44c96008b4fdf261ab31e458b
title: MarketingObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-marketingobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-marketingobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c5b0c8da29b23f0651e40f8aa444243522a09dc3403b3282d001aa79d92cabb
products:
  - Salesforce Platform
---

# MarketingObject

A marketing object is a high-volume, low-latency custom object that stores data for personalizing content in your marketing campaigns. A marketing object supports a subset of `CustomObject` fields and uses the `__mo` suffix instead of `__c`.

## Declarative Metadata File Suffix and Directory Location

Marketing objects are defined as part of the custom object definition. See [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md) for more information.

## Version

MarketingObject components are available in API version 68.0 and later.

## Fields

### label

- **Field Type**: string
- **Description**: Required. A label that represents the object throughout the Salesforce user interface.

### description

- **Field Type**: string
- **Description**: A description of the object. Maximum of 1,000 characters.

### fields

- **Field Type**: CustomField[]
- **Description**: Represents one or more fields on the marketing object. See [CustomField](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md).

### marketingObjectIndexes

- **Field Type**: MarketingObjectIndex[]
- **Description**: Defines one or more indexes on the marketing object.

Marketing objects don't support other `CustomObject` fields.

## Declarative Metadata Sample Definition

The following is a sample XML definition of a lead business process.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
....
    <label>Campaign Interaction</label>
      <description>Stores high-volume campaign interaction records.</description>
      <fields>
          <fullName>CampaignId__c</fullName>
          <label>Campaign Id</label>
          <type>Text</type>
          <length>18</length>
          <required>true</required>
      </fields>
      <fields>
          <fullName>InteractionType__c</fullName>
          <label>Interaction Type</label>
          <type>Text</type>
          <length>40</length>
      </fields>
      <marketingObjectIndexes>
          <fields>
              <name>CampaignId__c</name>
              <ordinal>1</ordinal>
              <sortDirection>ASC</sortDirection>
          </fields>
          <label>Primary Key</label>
          <isUnique>true</isUnique>
          <isPrimary>true</isPrimary>
      </marketingObjectIndexes>
....
</CustomObject>
```

## MarketingObjectIndex

Represents an index defined on a marketing object. Referenced from the `marketingObjectIndexes` field of `CustomObject`.

Unlike [Index](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-index.md), which is its own `Metadata` component with a unique `fullName`, `MarketingObjectIndex` is a value type that's always defined inline within the marketing object's `CustomObject` definition. An index doesn't have a `fullName`. Its only identifier is `label`.

### fields

- **Field Type**: MarketingObjectIndexField[]
- **Description**: The ordered list of fields that make up the index.

### isPrimary

- **Field Type**: boolean
- **Description**: Required. Specifies whether this index is the primary key index for the marketing object. Every marketing object must define exactly one index with `isPrimary` set to `true`.

### isUnique

- **Field Type**: boolean
- **Description**: Required. If `true`, the fields in the index must be unique.

### label

- **Field Type**: string
- **Description**: Required. A label that identifies the index. This is the only identifier for a `MarketingObjectIndex`—it doesn't have a `fullName`.

### Usage Notes

- A marketing object supports a maximum of 10 indexes, and each index supports a maximum of 5 fields. (Both limits are org-configurable defaults.)
- A marketing object must define exactly one index with `isPrimary` set to `true`. If the org requires it, every field referenced by the primary-key index must also be marked `required` on the marketing object.

## MarketingObjectIndex (Single Field)

Represents a single field participating in a `MarketingObjectIndex`.

### name

- **Field Type**: string
- **Description**: Required. The API name of the `CustomField` being indexed.

### ordinal

- **Field Type**: int
- **Description**: Required. The position of this field within the index. The first field has a value of `1`.

### sortDirection

- **Field Type**: string
- **Description**: The sort order for this field within the index. Valid values are `ASC` and `DESC`.

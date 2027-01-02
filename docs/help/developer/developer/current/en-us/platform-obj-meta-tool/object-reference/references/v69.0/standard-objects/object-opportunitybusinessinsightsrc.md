---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8c4486a9c2f06584c5ff4815e524115eaf294f94caf6fccce6a6089d1b2e9d7
title: OpportunityBusinessInsightSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-opportunitybusinessinsightsrc.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitybusinessinsightsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cba45cc4e473021f3371252da0795f3738dccd65ff154ea9dab2c84b77176a35
products:
  - Salesforce Platform
---
# OpportunityBusinessInsightSrc

## Version

Introduced in API version 68.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Opportunity Business Insight Source.

### OpportunityBusinessInsightId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** OpportunityBusinessInsight
- **Relationship type:** masterdetail
- **Refers to:** [OpportunityBusinessInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitybusinessinsight.html)

### ParentSourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ParentSource
- **Relationship type:** relationship
- **Refers to:** [OpportunityBusinessInsightSrc](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitybusinessinsightsrc.html)

### ReferenceRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html), [VideoCallInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocallinsight.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OpportunityBusinessInsightSrcHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d803f34ad5cd7be37d79f25a6a6ba4d43ef83688906c002d6b4bc6bb9cce0ac
title: ChatterAnswersReputationLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-chatteranswersreputationlevel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatteranswersreputationlevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a49781878caa1915874d8a292fd28ef5552ce1a258195245726ddf1b467a225
products:
  - Salesforce Platform
---
# ChatterAnswersReputationLevel

Represents a reputation level within a Chatter Answers zone.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

## Version

Introduced in API version 26.0.

## Supported Calls

`create()`, `delete()`, `query()`, `retrieve()`, `update()`

## Fields

### CommunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the zone for which you’re creating the reputation level.
- **Relationship name:** Community
- **Relationship type:** masterdetail
- **Refers to:** Community

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Name of the reputation level.

### Value

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Minimum number of points for this level.

## Usage

Use to create or edit reputation levels for the zone.


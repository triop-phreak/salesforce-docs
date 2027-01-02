---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae9c82413630d0ad73bc6f813811f7d06feda1a778d7a60ba467ed0bb8948168
title: ChatterAnswersReputationLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-chatteranswersreputationlevel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-chatteranswersreputationlevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54d4bd3619f41e22924e896769e102c341629f12f0483dd7c714220fd942ea28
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


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c88358f3a5bb16107e7fccafc50f57cd1006d595a050ebbf2e7de2a893872e8
title: QuestionReportAbuse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-questionreportabuse.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-questionreportabuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a55322f1a67f41255dde0bf789b91fbab88e1b8098d5f5cb6928312ef028dec
products:
  - Salesforce Platform
---
# QuestionReportAbuse

Represents a user-reported abuse on a Question in a Chatter Answers zone.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Question from which the user reported abuse.

### QuestionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Question from which the user reported abuse.
- **Relationship name:** Question
- **Relationship type:** masterdetail
- **Refers to:** [Question](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-question.html)

### Reason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The reason the user reported abuse on the Question, such as `Spam`, `Hateful`, or `Inappropriate`.

## Usage

Use this object to track user-reported abuse on questions created in a Chatter Answers zone.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64408f442f77476fa3a9eae63c87ecc6015803784cf04c8954eab7416130fcac
title: TodayGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-todaygoal.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-todaygoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6979b2abbec5bf47f8364bd705c3666ecf533acf86c066c5eb2540fecf4dfe3d
products:
  - Salesforce Platform
---
# TodayGoal

Sets the quarterly sales goal on the performance chart.

## Version

Introduced in API version 35.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the goal.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the user of the goal.

This field is unique within your organization.

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Value

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The customizable sales goal for the quarter.

## Usage

This object is specific to the performance chart and has no impact on forecast quotas or any other type of goal. The performance chart is available on the home page when Seller Home is not enabled.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TodayGoalChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TodayGoalShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d7923150a1e53d27f86d5c05b8033269cb7cc00de4d9424280763ba96013a7c
title: OperatingHours
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-operatinghours.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9bc2b1c13ad394e336af535f2809da1c88ab4399012dfc6e93a79f48e360268
products:
  - Salesforce Platform
---
# OperatingHours

Represents the hours in which a service territory, service resource, or account is available for work. OperatingHours is used by Field Service, Salesforce Scheduler, Salesforce Meetings, Sales Engagement, and Workforce Engagement.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the operating hours. Add any details that aren’t included in the name.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the operating hours. For example, `Summer Hours`, `Winter Hours`, or `Peak Season Hours`.

### OperatingHoursRowType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 57.0

### TimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The time zone that the operating hours fall within.

## Usage

By default, only System Administrators can view, create, and assign operating hours.

Service territory members—which are service resources who can work in the territory—automatically use their service territory’s operating hours. If a resource needs different operating hours than their territory, create separate operating hours for them from the Operating Hours tab. Then, select the desired hours in the `Operating Hours` lookup field on the service territory member detail page.

To view a service resource’s operating hours for a particular territory, navigate to their Service Territories related list and click the Member Number for the territory. You reach the service territory member detail page, which lists the member’s operating hours and dates during which they belong to the territory.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OperatingHoursChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

- [OperatingHoursHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghourshistory.md): Introduced in API version 62.0.


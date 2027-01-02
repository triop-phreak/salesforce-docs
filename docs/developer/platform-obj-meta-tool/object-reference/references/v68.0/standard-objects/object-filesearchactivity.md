---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c193b93eeb5e7bebc2f344b8802beae914ac36596f87923abf5aa8a0508096c8
title: FileSearchActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-filesearchactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-filesearchactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3e08c0a65bba6e6eeb988cb22e75d802d626aa4fb4ae928dd086dff44391a85
products:
  - Salesforce Platform
---
# FileSearchActivity

Represents search activity on a file.

## Version

Introduced in API version 38.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AvgNumResults

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The number of search results returned for the search term. If Period is also included, this value is aggregated based on the time period specified.

### ClickRank

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The order that the file appeared in the search results when users clicked it from the list of results.

### CountQueries

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of searches for the period (day, month, or year).

### CountUsers

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of individual users who clicked the file.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of search activity.

### Period

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The time period that the search count is applied to. For example, a record where the Count is 70 and the Period is Monthly indicates that 70 searches took place over the past month. Totals are aggregated daily for the current month, monthly from the past full month through the past full year, and yearly beyond that.
- **Possible values:**
  - **DAY** — DAY
  - **MONTH** — MONTH
  - **YEAR** — YEAR

### QueryDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date of the search.

### QueryLanguage

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language filter that’s applied to the user’s search.

### SearchTerm

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The first 100 characters of the search term that was used to search published files.


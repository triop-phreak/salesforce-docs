---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37175decf798df81822857bd464b58a89284a161cf6a413d9ac660f4325ee8d1
title: SearchActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-searchactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-searchactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c7b2a98279597891155952173836f6af5a01112b46248aa0af43e07c2725156
products:
  - Salesforce Platform
---
# SearchActivity

Represents search activity on a Knowledge article. Also known as KnowledgeSearchActivity.

## Version

Introduced in API version 38.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- The Knowledge Base Search Dashboard permission must be enabled in your org.

## Fields

### AvgNumResults

- **Type:** double
- **Properties:** Filter, Sort
- **Description:** The number of search results returned for the search term. If Period is also included, this value is aggregated based on the time period specified.

### ClickRank

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The order that the article appeared in the search results when the user sorted the results by relevance and clicked it from the list of results.

### ClickedRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the clicked article.

This field is a polymorphic relationship field.
- **Relationship name:** ClickedRecord
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html)

### ClickedRecordName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The title of the clicked article taken when the user sorts the search results by relevance.

### CountQueries

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of searches for the period (day, month, or year).

### CountUsers

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of individual users who clicked the article.

### KbChannel

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The channel that’s applicable to the article.
- **Possible values:**
  - **AllChannels** — AllChannels — All Channels
  - **App** — App — Internal App
  - **Csp** — Csp — Customer
  - **Pkb** — Pkb — Public Knowledge Base
  - **Prm** — Prm — Partner

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of search activity.

### Period

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The time period that the search count is applied to. For example, a record where the Count is 70 and the Period is Monthly indicates that 70 searches took place over the past month. Totals are aggregated daily for the current month, monthly from the past full month through the past full year, and yearly beyond that.

Activity totals are collected nightly and aren’t in real time.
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
- **Description:** The first 100 characters of the search term that was used to search published articles in the knowledge base.


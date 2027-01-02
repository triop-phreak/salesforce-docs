---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1da3e544319e10e3b7b006d55f66d149953a495c3cfa69445d6b67f3087ebc40
title: AccountInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eccbaf5076d3432d6775f83df6aa735472e9bf609a1a5cadd1551a8e770858c
products:
  - Salesforce Platform
---

# AccountInsight

Represents an individual insight (a key business development) related to an account record.

## Version

Introduced in API version 41.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To see an insight related to a specific account, users need a Sales Cloud Einstein license and access to the account record. As of the Spring ’20 release, Pardot and Sales Engagement users no longer have access to this object.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the related account record.
- **Relationship name:** Account
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AccountName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Activity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ActualHeardWithinDays

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reserved for future use.

### CompetitorName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field has been deprecated as of API version 45.0.

### ContactName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field is not in use as of API version 46.0.

### ContactTitle

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** This field is not in use as of API version 46.0.

### ExpectedHeardWithinDays

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reserved for future use.

### LastHeard

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Reserved for future use.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Einstein Account Insight.

### NumberOfNewsArticles

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of news articles related to insights of type `M&A activity detected`, `Company is expanding`, and `Leadership changes`.

### Rationale

- **Type:** string
- **Properties:** Filter, Group, Nillable
- **Description:** The explanation for an insight, providing more background information and details that are specific to the org.

### Score

- **Type:** double
- **Properties:** Create, Filter, Sort, Update

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable
- **Description:** The title of the insight.

### TrendType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The trend type of the insight. Possible values include:

- Negative
- Positive
- Informational

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of insight. Possible values include:

- M&A activity detected
- Company is expanding
- Leadership changes

## Usage

This object is read-only and isn’t supported with workflows, triggers, or process builder.


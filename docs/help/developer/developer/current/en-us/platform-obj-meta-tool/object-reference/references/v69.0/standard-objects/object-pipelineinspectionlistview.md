---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2af25ccac3cafe6c514f0a205630892d858eefef271cd95e7923f3615e71e26d
title: PipelineInspectionListView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pipelineinspectionlistview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pipelineinspectionlistview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 626b09eae2fae997be9b56a5896ae36e6c83c17ebdcabb2b2b6c51d063f460dc
products:
  - Salesforce Platform
---
# PipelineInspectionListView

Represents a pipeline view, an intelligence view, or a saved filter. A pipeline view shows a set of opportunity records, based on specific criteria. An intelligence view shows a set of account, lead, or contact records, based on specific criteria.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ChangePeriodLiteralType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The date literal associated with the pipeline changes metrics group, used for filtering by a custom time period.
- **Possible values:**
  - **CUSTOM_DATE** — CUSTOM_DATE
  - **FOUR_WEEKS_AGO** — FOUR_WEEKS_AGO
  - **ONE_MONTH_AGO** — ONE_MONTH_AGO
  - **ONE_WEEK_AGO** — ONE_WEEK_AGO
  - **START_OF_THE_PERIOD** — START_OF_THE_PERIOD
  - **THIS_MONTH** — THIS_MONTH
  - **THIS_WEEK** — THIS_WEEK
  - **THREE_MONTHS_AGO** — THREE_MONTHS_AGO
  - **THREE_WEEKS_AGO** — THREE_WEEKS_AGO
  - **TWO_MONTHS_AGO** — TWO_MONTHS_AGO
  - **TWO_WEEKS_AGO** — TWO_WEEKS_AGO

### ChangePeriodStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The start date used when filtering by a custom time period for pipeline changes metrics and forecast category metrics groups.

### DateLiteralType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The date literal associated with the pipeline and intelligence views, used for filtering by the close date, created date, or activity date.

Possible values are:

| | Accounts | Contacts & Leads | Opportunities |
| --- | --- | --- | --- |
| `ALL_TIME` | Checkmark icon | Checkmark icon * * | Checkmark icon * * |
| `CUSTOM_DATE` | Checkmark icon | Checkmark icon | Checkmark icon |
| `DATE_NONE` * | Checkmark icon | | |
| `LAST_180_DAYS` * | Checkmark icon | | |
| `LAST_365_DAYS` * | Checkmark icon | | |
| `LAST_90_DAYS` * | Checkmark icon | | |
| `LAST_MONTH` | | Checkmark icon | |
| `NEXT_FISCAL_QUARTER` | | | Checkmark icon |
| `NEXT_MONTH` | | | Checkmark icon |
| `NEXT_WEEK` | | | Checkmark icon |
| `THIS_FISCAL_QUARTER` | | Checkmark icon | Checkmark icon |
| `THIS_MONTH` | | Checkmark icon | Checkmark icon |
| `THIS_WEEK` | | Checkmark icon | Checkmark icon |

* Available in API version 60.0 and later.

** Available on the "My Important" list views.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The end date used when filtering by a custom time period for close dates.

### IsSystemManaged

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the system is managing changes to visibility and deletion of a pipeline view (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### ListViewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 53.0
- **Description:** The ID of the associated ListView record. This field is unique within your organization.

This is a relationship field.
- **Relationship name:** ListView
- **Relationship type:** masterdetail
- **Refers to:** [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html)

### MarketSegments

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 61.0
- **Description:** The customer segments selected in the Prospecting Center view.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The start date used when filtering by a custom time period for close dates.

### SummaryField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The opportunity field specified in a pipeline view to summarize pipeline inspection metrics.

Possible values are standard field names or custom field IDs for custom currency and number fields.
- **Possible values:**
  - **Amount** — Amount
  - **ExpectedRevenue** — ExpectedRevenue
  - **TotalOpportunityQuantity** — TotalOpportunityQuantity
  - **custom_field_ID** — custom_field_ID

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The ID of the user whose records you want to see by default in the list view. This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ViewType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The corresponding API name for the pipeline or intelligence view type.
- **Possible values:**
  - **MY_ACCOUNTS** — MY_ACCOUNTS — Available in API version 60.0 and later.
  - **MY_AGENTFORCE_SDR_CONTACTS** — MY_AGENTFORCE_SDR_CONTACTS — Available in API version 64.0 and later.
  - **MY_AGENTFORCE_SDR_LEADS** — MY_AGENTFORCE_SDR_LEADS — Available in API version 63.0 and later.
  - **MY_CONTACTS** — MY_CONTACTS
  - **MY_IMPORTANT_ACCOUNTS** — MY_IMPORTANT_ACCOUNTS — Available in API version 60.0 and later.
  - **MY_IMPORTANT_CONTACTS** — MY_IMPORTANT_CONTACTS
  - **MY_IMPORTANT_LEADS** — MY_IMPORTANT_LEADS
  - **MY_IMPORTANT_OPPORTUNITIES** — MY_IMPORTANT_OPPORTUNITIES
  - **MY_LEADS** — MY_LEADS
  - **MY_PIPELINE** — MY_PIPELINE
  - **MY_PROSPECTING_CENTER_ACCOUNTS** — MY_PROSPECTING_CENTER_ACCOUNTS — Available in API version 61.0 and later.

## Usage

Use this object to retrieve the metadata for a pipeline inspection view.


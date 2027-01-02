---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7d7cf9b0b00ab32959c76e0f9ef5e637b575ad6e1177f450aeb5521fffc6b18
title: ForecastingSubmissionItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingsubmissionitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsubmissionitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f072afaaba393bfb142698c3ba528acb1ad834f244dde98f34b805a225019914
products:
  - Salesforce Platform
---
# ForecastingSubmissionItem

Represents the values for each forecast category in a submitted forecast.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Amount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** For forecasting types that use Amount as the measure, the amount for the forecast category. Amounts must be provided in the corporate currency.

### ForecastingItemCategory

- **Type:** picklist
- **Properties:** Filter, Group, Sort
- **Description:** The category the forecast belongs to.

- **For individual forecast category rollups, the possible values are:**
- **For cumulative forecast rollups, the possible values are:**
- **For either cumulative or individual forecast category rollups, the possible values are:**
- **Possible values:**
  - **PipelineOnly** — PipelineOnly — Rollup from Pipeline opportunities only.
  - **BestCaseOnly** — BestCaseOnly — Rollup from Best Case opportunities only.
  - **MostLikelyOnly** — MostLikelyOnly — Rollup from Most Likely opportunities only.
  - **CommitOnly** — CommitOnly — Rollup from Commit opportunities only.
  - **OpenPipeline** — OpenPipeline — Rollup from Pipeline, Best Case, Most Likely, and Commit opportunities.
  - **BestCaseForecast** — BestCaseForecast — Rollup from Best Case, Most Likely, Commit, and Closed opportunities.
  - **MostLikelyForecast** — MostLikelyForecast — Rollup from Most Likely, Commit, and Closed opportunities.
  - **CommitForecast** — CommitForecast — Rollup from Commit and Closed opportunities.
  - **ClosedOnly** — ClosedOnly — Rollup from Closed opportunities only.

### ForecastingSubmissionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the forecast submission.

This field is a relationship field.
- **Relationship name:** ForecastingSubmission
- **Relationship type:** masterdetail
- **Refers to:** [ForecastingSubmission](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsubmission.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only. The ID of this record.

### Quantity

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** For forecasting types that use Quantity as the measure, the quantity for the forecast category. Quantities must be provided in the corporate currency.


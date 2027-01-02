---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcf14e4c77645e9cb67aea9e9e74856c722260100a4b40808f70dda8b17cea73
title: ScoreRangeClassification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/tooling-api-objects-scorerangeclassification.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/tooling-api-objects-scorerangeclassification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 707b60b2642eb4743374db80787d1e0d961a2fd7b00ea77d22f7741f2707b8d2
products:
  - Health
---

# ScoreRangeClassification

Represents the different score ranges of a score category and how scores in those ranges are classified or interpreted. This object is available in API version 55.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

Requires the Unified Health Scoring license.

## Fields

### ClassificationName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The interpretation or classification of scores in the specified range.

    Example: Good, Great, Excellent


### ColorHexadecimalCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The hexadecimal code for the color that represents the range and its interpretation.

    **tip:** Be mindful of cultural differences when you choose a color code. Different colors mean different things in different cultures.


### RangeEndValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The end point of a score range classification.

### RangeStartValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The start point of a score range classification.

### ScoreCategoryId

-   **Type**: Master-detail
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The score category whose score range and classification are defined.

    This field is a relationship field.

-   **Refers To**: ScoreCategory

## Usage

Define multiple ranges to cover the full range of a category’s score and classify how scores in each range are interpreted. Ensure that the ranges don’t overlap or leave any gaps between them.


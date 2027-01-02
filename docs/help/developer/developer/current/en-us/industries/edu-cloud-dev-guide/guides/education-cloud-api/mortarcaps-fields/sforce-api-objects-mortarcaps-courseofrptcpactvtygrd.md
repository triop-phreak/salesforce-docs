---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02f96a3a34bf159bb9b66b412793e4c93569e6223bccc16c7201803ef2bc63e5
title: CourseOfrPtcpActvtyGrd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-courseofrptcpactvtygrd.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-courseofrptcpactvtygrd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f7ad33e0a342de8b3bbf1923f70c6e0e71a9ecbcdfee98292adfbfad4552b51
products:
  - Education
---

# CourseOfrPtcpActvtyGrd

Represents the grade a course offering participant received for an activity. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### RankingGroupSize

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total number of course offering participants in the ranking group used to calculate the percentile rank for the activity.

### PercentageAchieved

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the maximum score that the course offering participant achieved for the activity.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88fe8e4c46af571fc7831d81c142853747dfebb31391142039ebae2c4b29023c
title: Fields on AssessmentIndicatorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-assessmentindicatordefinition-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-assessmentindicatordefinition-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05b8cb5cc502165acd76a1a98fd0c188f768b8b362753cb4f853f21423a7aaf5
products:
  - Life Sciences
---

# Fields on AssessmentIndicatorDefinition

Life Sciences Cloud fields extend the AssessmentIndicatorDefinition object to represent the default comparison rule for store checks.

## Fields

### DefaultComparisonRule

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The default rule for comparing the actual and target values on RetailVisitKpi.
-   **Possible values**:

    -   No Comparison Applied
    -   Actual Value Equals Target Value
    -   Actual Value Does Not Match Target Value
    -   Actual Value Is Greater than Target Value
    -   Actual Value Is Greater than or Equal to Target Value
    -   Actual Value Is Less than Target Value
    -   Actual Value Is Less than or Equal to Target Value
    -   Actual Value Is After Target Value
    -   Actual Value Is On or After Target Value
    -   Actual Value Is Before Target Value
    -   Actual Value Is On or Before Target Value
    -   Actual Value Contains Target Value
    -   Actual Value Does Not Contain Target Value
    -   Actual Value Contains All Elements of Target Value
    -   Actual Value Contains at Least One Element of Target Value
    -   Actual Value Contains None of the Target Value Elements

For more information on the AssessmentIndicatorDefinition object, see [AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_assessmentindicatordefinition.htm).


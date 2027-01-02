---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0898f5969398d33d967c58d5b6a760d858c864e22cf3239bb58be81fccb42950
title: ActionPlanTmplItmAssessmentInd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-actionplantmplitmassessmentind.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-actionplantmplitmassessmentind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6647c027aa6a63aa5d8074375597410fadfd7a04a7e7f931ef4e37afd623240b
products:
  - Public Sector
---

# ActionPlanTmplItmAssessmentInd

Represents the action plan template items and the assessment indicator definitions associated with them.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### ActionPlanTemplateItemId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The action plan template item that is associated with the assessment indicator definition.

    This field is a relationship field.

-   **Relationship Name**: ActionPlanTemplateItem
-   **Relationship Type**: Master-detail
-   **Refers To**: ActionPlanTemplateItem (the detail object)

### AssessmentIndDefinitionId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The assessment indicator definition that is associated with the action plan template item.

    This field is a relationship field.

-   **Relationship Name**: AssessmentIndDefinition
-   **Relationship Type**: Master-detail
-   **Refers To**: AssessmentIndicatorDefinition (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the action plan template item assessment indicator definition.

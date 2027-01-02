---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b264a43046465965206d2fff8618639bbfa90798794fdb78f318845d3466228
title: Fields on ActionPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-actionplantemplate-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-actionplantemplate-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4113d321885b467f2d9e85e26060327910bbe978dfbc8cf12b3c42877610d516
products:
  - Life Sciences
---

# Fields on ActionPlanTemplate

Life Sciences Cloud fields extend the standard ActionPlanTemplate object for integration with external systems.

## Fields

### ParentTemplateId

-   **Type**: Reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the parent template associated with the action plan template.

    This field is a relationship field.

-   **Relationship Name**: ParentTemplate
-   **Refers To**: ActionPlanTemplate

### SourceSystemIdentifier

-   **Type**: String
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: String
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into this object.


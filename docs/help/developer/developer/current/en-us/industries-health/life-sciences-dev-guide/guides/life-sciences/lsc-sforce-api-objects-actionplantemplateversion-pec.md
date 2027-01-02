---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8e660ccb745e2a1842f814c8f002d3d4a699adf803ff31e094619b728641735
title: ActionPlanTemplateVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplantemplateversion-pec.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplantemplateversion-pec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ace186670077d9f482625c3c00dd9a7425e8a087c4738630f84fb9726afb88d
products:
  - Life Sciences
---

# ActionPlanTemplateVersion

Represents the version of an action plan template.

The ActionPlanTemplateVersion object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Provider Engagement Compliance. To learn about the fields that are used in Key Account Management, see the ActionPlanTemplateVersion object documentation in the Key Account Management section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the compliance program template that the action plan template version represents.

    This field is a relationship field.

-   **Relationship Name**: ActionPlanTemplate
-   **Relationship Type**: Master-detail
-   **Refers To**: ActionPlanTemplate (the master object)

### ActivationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort
-   **Description**: The date when the provider engagement compliance template becomes active.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the action plan template version.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdc9885d515cd1277187778514e75526505dd434117ec9544160c1ea87e006ce
title: ActionPlanTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplantemplateitem-pec.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplantemplateitem-pec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de3af7569f536e7172a2f37c35186d4d4e29ec7f1a3176ab8b4f3114f56e8983
products:
  - Life Sciences
---

# ActionPlanTemplateItem

Standard and custom fields extend the standard ActionPlanTemplateItem object to represent the cycles and display order of cycles in an action plan template.

The ActionPlanTemplateItem object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Provider Engagement Compliance. To learn about the fields that are used in Key Account Management, see the ActionPlanTemplateItem object documentation in the Key Account Management section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateVersionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The associated compliance program template version. This field is a relationship field.
-   **Relationship Name**: ActionPlanTemplateVersion
-   **Relationship Type**: Master-detail
-   **Refers To**: ActionPlanTemplateVersion (the master object)

### DisplayOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order of compliance program template cycles.

### ItemEntityType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of action plan template item entity.
-   **Possible values**:

    -   `PrvdEngmtComplianceCycle`—Provider Engagement Compliance Cycle

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into this object.


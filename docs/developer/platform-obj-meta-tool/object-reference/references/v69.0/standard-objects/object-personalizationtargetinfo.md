---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a2d38c2f816e7cd993443d4c818ec1f1ee3ab485e2db73297d1de1dbe1164a7
title: PersonalizationTargetInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-personalizationtargetinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationtargetinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9eb8ed61dd14cbf5ed752eb6fd7fdbc9a7a04680f113a37b1cc2dfbf17a8cc76
products:
  - Salesforce Platform
---
# PersonalizationTargetInfo

Represents a target for an audience.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ContainerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the Experience Cloud site or org that contains the target.

### DraftRowId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the draft PersonalizationTargetInfo.

### GroupName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Group name of the target. Groups bundle related targets. You can have up to 2,000 groups and 500 targets per group.

### PublishStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Publish status of the target.
- **Possible values:**
  - **Draft**
  - **Live**

### TargetType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of the target. Custom objects are also supported.

You can have up to 2,500 `ExperienceVariation` targets and 25,000 record targets.
- **Possible values:**
  - **ExperienceVariation**
  - **NavigationLinkSet**
  - **Topic**
  - **CollaborationGroup**
  - **KnowledgeArticle**
  - **ContentDocument**
  - **ManagedContent**
  - **Report**
  - **Dashboard**

### TargetValue

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Value of the target. For ExperienceVariation, this is the developer name of the Experience Variation or the record ID for the object.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c82f46499c103986e9ac9d56b9ff08a4e24abec86fe7baa73917de91eab3989
title: ProductGuidancePrstDpnd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-productguidanceprstdpnd.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-productguidanceprstdpnd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 300a294063901a0cad190c23b3e91545cf44c8e1ed4cc1f68beacaf1217304d5
products:
  - Life Sciences
---

# ProductGuidancePrstDpnd

Reserved for future use.


## Fields

### DependencyType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies whether to show the dependent presentation page before or after the target page.
- **Possible values**:

  - `Postrequisite`
  - `Prerequisite`

### DisplayOrder

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The order in which dependent content is shown to users. Lower values appear first.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the dependency is active and enforced (`true`) or not (`false`).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferencedDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the product guidance presentation dependency.

### ProductGuidanceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The product guidance that has dependencies on presentation pages or presentations.

  This field is a relationship field.

- **Relationship Name**: ProductGuidance
- **Relationship Type**: Master-detail
- **Refers To**: ProductGuidance (the master object)

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The presentation page or presentation that must be shown before the target page renders in the presentation player.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Refers To**: Presentation, PresentationPage


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86534fc4651def41b8a14935bba5b7b3bd98138941206eb288e00fa5d962f9b9
title: PartyRoleRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-partyrolerelation.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-partyrolerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ce7d1fc7d213a798ab4e18d203eedfc45ae1ded25b39d8ab5656468fba0000b
products:
  - Sales Cloud
---

# PartyRoleRelation

Represents information about the type of relationship between the participants in a relationship. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the party role relationship.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RelatedInverseRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record that specifies the inverse relationship between the roles.

    This field is a relationship field.

-   **Relationship Name**: RelatedInverseRecord
-   **Relationship Type**: Lookup
-   **Refers To**: PartyRoleRelation

### RelatedRoleName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role that's related to another role in the relationship.

### RelationshipObjectName

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The object that's associated with the relationship.
-   **Default value**: `Account_Account_Relationship`
-   **Possible values**:

    -   `Account_Account_Relationship`—Account Account Relationship
    -   `Contact_Contact_Relationship`—Contact Contact Relationship

### RoleName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the role in the relationship.

### ShouldCreaInversRoleAuto

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether a role record should be created automatically for the relationship (true) or not (false).
-   **Default value**: `false`


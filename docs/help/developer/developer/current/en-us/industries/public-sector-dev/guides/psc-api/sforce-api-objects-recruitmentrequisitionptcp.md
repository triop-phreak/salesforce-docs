---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 733d44473cb7ce91120cf04d6c070ee0f1638bb9b92ab392f4a48b6b45a04908
title: RecruitmentRequisitionPtcp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-recruitmentrequisitionptcp.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-recruitmentrequisitionptcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dd8a45057b6b38b7b16bc239fb97096c26662b2043b577fd7f72a92d1c5cf59
products:
  - Public Sector
---



# RecruitmentRequisitionPtcp

Represents information about a user or group of participants who have access to a recruitment requisition. This object is available in API version 62.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.


## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Talent Recruitment Management is enabled in your org and Compliant Data Sharing is enabled for the RecruitmentRequisition object. To access the object, you need these permissions.

|User Type|Permission Set|
|---------|--------------|
|Internal Users|Talent Recruitment Management Specialist Access<br/> AND<br/> Configure Compliant Data Sharing OR Use Compliant Data Sharing permission from the Compliant DataSharing permission set license|
|Salesforce Platform Users|Talent Recruitment Management Hiring Manager Access<br/> OR<br/> Talent Recruitment Management Employee Access|
|Customer and Partner Community Users|Talent Recruitment Management Applicant Access|

## Fields

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments about why the participant has access to the recruitment requisition.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the participant's association with the recruitment requisition is active (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the recruitment requisition participant record.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The participant associated with the recruitment requisition participant record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Refers To**: Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant role associated with the recruitment requisition participant record.

    This field is a relationship field.

-   **Relationship Name**: ParticipantRole
-   **Refers To**: ParticipantRole

### RecruitmentRequisitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The recruitment requisition associated with the recruitment requisition participant record.

    This field is a relationship field.

-   **Relationship Name**: RecruitmentRequisition
-   **Relationship Type**: Master-detail
-   **Refers To**: RecruitmentRequisition (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [RecruitmentRequisitionPtcpFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [RecruitmentRequisitionPtcpHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.






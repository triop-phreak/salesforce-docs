---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 003ff2389bcacf6410465f6953b37bdf91ea2e48c27e541ef01b55480706620a
title: ApplicationFormEvalPtcp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-applicationformevalptcp.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-applicationformevalptcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a89da9f60a79a736a45645432bf6d56e8860ec347fa9c21c0ce638836e137a6
products:
  - Public Sector
---



# ApplicationFormEvalPtcp

Represents information about a user or group of participants who have access to an application form evaluation. This object is available in API version 62.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.


## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Talent Recruitment Management is enabled in your org and Compliant Data Sharing is enabled for the ApplicationFormEvaluation object. To access the object, you need these permissions.

|User Type|Permission Set|
|---------|--------------|
|Internal Users|Talent Recruitment Management Specialist Access<br/>AND<br/> Configure Compliant Data Sharing OR Use Compliant Data Sharing permission from the Compliant DataSharing permission set license|
|Salesforce Platform Users|Talent Recruitment Management Hiring Manager Access<br/> OR<br/> Talent Recruitment Management Employee Access|
|Customer and Partner Community Users|Talent Recruitment Management Applicant Access|

## Fields

### ApplicationFormEvaluationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The application form evaluation associated with the application form evaluation participant record.

    This field is a relationship field.

-   **Relationship Name**: ApplicationFormEvaluation
-   **Relationship Type**: Master-detail
-   **Refers To**: ApplicationFormEvaluation (the master object)

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The comments about why the participant has access to the application form evaluation.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the participant's association with the application form evaluation is active (true) or not (false).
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
-   **Description**: The name of the application form evaluation participant record.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The participant associated with the application form evaluation participant record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Refers To**: Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The participant role associated with the application form evaluation participant record.

    This field is a relationship field.

-   **Relationship Name**: ParticipantRole
-   **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ApplicationFormEvalPtcpFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ApplicationFormEvalPtcpHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.






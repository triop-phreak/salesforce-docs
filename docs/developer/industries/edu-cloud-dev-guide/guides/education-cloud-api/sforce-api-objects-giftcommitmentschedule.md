---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33cc4266906bdedbd3aa5f064e79beae0a88a9a4d62f585401c5712a0b558dd3
title: GiftCommitmentSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-giftcommitmentschedule.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-giftcommitmentschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4524e572b6b9026847eaba997bcd053e0b62703ac14c4464837245d4b82d547a
products:
  - Education
---

# GiftCommitmentSchedule

Represents the schedule for fulfilling the commitment. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Education Cloud Full Access license or the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### AdvancementType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of advancement for the gift commitment schedule.
-   **Possible values**:

    -   `Alumni`
    -   `Faculty or Staff`
    -   `Other Individual`
    -   `Parent`
    -   `Private Institution Trustee or Board Member`
    -   `Public Institution Board Member`
    -   `Student`

### GenerationalCohort

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the generational cohort for the gift commitment schedule.
-   **Possible values**:

    -   `Baby Boomers (1946-1964)`
    -   `Generation Alpha (2013-2025)`
    -   `Generation X (1965-1980)`
    -   `Generation Z (1997-2012)`
    -   `Millennials (1981-1996)`
    -   `Silent Generation (1928-1945)`

### GraduationAchievement

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the graduation achievement for the gift commitment schedule.
-   **Possible values**:

    -   `Associate Degree`
    -   `Certificate or Award`
    -   `Multiple Degrees`
    -   `Non-Graduate`
    -   `Other`
    -   `Postgraduate Degree`
    -   `Secondary Diploma`
    -   `Undergraduate Degree`

### GraduationCohort

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the graduation cohort for the gift commitment schedule.
-   **Possible values**:

    -   `0-5 Years Since Graduation`
    -   `11-20 Years Since Graduation`
    -   `21-30 Years Since Graduation`
    -   `31-40 Years Since Graduation`
    -   `41-50 Years Since Graduation`
    -   `50+ Years Since Graduation`
    -   `6-10 Years Since Graduation`

For more information, see [GiftCommitmentSchedule in Fundraising](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/npc_fundraising_api_objects_giftcommitmentschedule.htm).


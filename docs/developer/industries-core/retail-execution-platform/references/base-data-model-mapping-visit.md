---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b400c17cb1d2b20246f536a6af07a0d3f1ab8066b1b836e77f962634e7468ec7
title: Visit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-visit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-visit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e638a38a24c7ff43eba19b5cba4ff557f8cfb914b9d53e6117f14476067f6f71
products:
  - Consumer Goods
---
# Visit

In the Consumer Goods Cloud Enhanced Platform Data Model, a visit belongs to an account and depends on its Visit Specification. To create a visit, follow these steps.

1. Set `PlaceId` to any location. The default solution uses a location named Default Location.
2. Set `AccountId` to an account. The visit belongs to the same Internal Organization Unit as the Visit Specification.
3. Assign a Visit Specification to the visit.
4. Set a planned visit start date and a planned visit end date.
5. Assign the visit to a user who belongs to the same Internal Organization Unit as the Visit Specification.

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountId`|Identifies the customer that the visit is for. Lists the visits of a customer and shows visits per customer in the agenda, customer overview, surveys, and visit details.|Yes|
|`ActualVisitEndTime`|Stores the time when the visit ends. Appears as the completion time and identifies completed automatic visits.||
|`ActualVisitStartTime`|Stores the time when the visit starts. The system sets it when the sales representative starts the visit.||
|`InstructionDescription`|Stores the instructions that the sales representative follows during the visit.||
|`PlaceId`|References the place or location that is linked to the visit.|Yes|
|`PlannedVisitEndTime`|Stores the planned end of the visit. Appears in the agenda, counts visits per day, and is saved when the sales representative plans a visit.|Yes|
|`PlannedVisitStartTime`|Stores the planned start of the visit. Appears and sorts in the agenda and visit lists, determines substitute validity, and is saved when the sales representative plans a visit.|Yes|
|`Status`|Stores the lifecycle state of the visit: planned, in progress, completed, or abandoned. Drives the calendar status filter, visit counts, and status labels. The system sets it when the sales representative starts or cancels a visit.|Yes|
|`StatusRemarks`|Stores a free-text note about the visit status. The sales representative enters it on the visit details screen, and it appears in call notes.||
|`VisitPriority`|Stores the priority of the visit.||
|`VisitorId`|Identifies the user who performs the visit. Shows the visits of the user and applies substitution periods.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountableId`|Identifies the user who is accountable for the visit. Finds the customers that a given sales representative already visited, for planning, the customer overview, and overdue customer checks.||
|`CreationMethod`|Stores how the visit is created, for example automatically by planning or manually by the sales representative. Identifies completed automatic visits.||
|`Description`|Stores the subject or title of the visit. Appears in the agenda and visit lists and is filled from the note that the sales representative enters.||
|`IsAllDayEvent`|Indicates that the visit is an all-day event in the agenda.||
|`IsVstCpltOsidRng`|Indicates that the visit is completed outside the allowed distance from the customer.||
|`IsVstStartOsidRng`|Indicates that the visit is started outside the allowed distance from the customer.||
|`ReasonCode`|Stores the reason that a visit is cancelled or abandoned, for example the store is closed. The sales representative chooses the reason from a list.||
|`TourId`|References the tour that the visit belongs to. Filters the agenda by tour and appears on the completed call and tour overview screens.||
|`VisitCreatedDate`|Stores the date and time when the visit is created.||
|`VisitSpecId`|References the Visit Specification, which defines the visit type. Filters visits by type, usage, and Internal Organization Unit in the agenda, customer visit list, surveys, and questions.|Yes|

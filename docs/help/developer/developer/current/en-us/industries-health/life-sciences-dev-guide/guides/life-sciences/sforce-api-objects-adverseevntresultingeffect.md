---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3f78dbd9c9c8cf876495fb7ef0f49af7b96bf3bf6940a536bf141601e376ad1
title: AdverseEvntResultingEffect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-adverseevntresultingeffect.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-adverseevntresultingeffect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee3e4afab83ce6a259df323d42bead4e8cffdda856cc352b246d4e43fb88bb3b
products:
  - Life Sciences
---

# AdverseEvntResultingEffect

Effect on the subject due to this event. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdverseEventEntryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent adverse incident associated with the effect.

  This field is a relationship field.

- **Relationship Name**: AdverseEventEntry
- **Relationship Type**: Master-detail
- **Refers To**: AdverseEventEntry (the master object)

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Captures the reporter's description of the resulting effect. This field is available in API version 69.0 and later.

### DescriptionLanguageName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies the language used in the native-language reaction or event description. This field is available in API version 69.0 and later.
- **Possible values**:

  

### DescriptionNativeLanguage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Captures the reporter's description of the reaction or event in their native language. This field is available in API version 69.0 and later.

### EffectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The effect of the adverse incident.

  This field is a polymorphic relationship field.

- **Relationship Name**: Effect
- **Refers To**: CareObservation, HealthCondition

### HospitalizationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates whether the event caused or prolonged hospitalization. This field is available in API version 69.0 and later.
- **Possible values**:

  - `Caused`
  - `Prolonged`

### IsFatal

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates whether the event resulted in death. This field is available in API version 69.0 and later.
- **Possible values**:

  - `Yes`
  - `No`

### IsIncapacitating

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates whether the event caused a persistent or significant incapacity. This field is available in API version 69.0 and later.
- **Possible values**:

  - `Yes`
  - `No`

### IsLifeThreatening

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates whether the event was life-threatening. This field is available in API version 69.0 and later.
- **Possible values**:

  - `Yes`
  - `No`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the research study.

### OccurrenceCountry

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates the country where the event occurred. This field is available in API version 69.0 and later.
- **Possible values**:

  

### ResultingEffectStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures the date the reaction started. This field is available in API version 69.0 and later.

### StudyType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Captures the type of study in which the reaction or event was observed. This field is available in API version 69.0 and later.
- **Possible values**:

  

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdverseEvntResultingEffectChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AdverseEvntResultingEffectFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AdverseEvntResultingEffectHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

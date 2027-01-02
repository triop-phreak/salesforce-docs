---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f55754b2c839754dbaec3af64e5b9d380cdeef87ee7be86f4fbd5bef58bcc52d
title: PersonLifeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-personlifeevent.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-personlifeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a7c1b58d29829e44fb96ffffc7fd0894f1765746a2d95685f77afd779e16203
products:
  - Public Sector
---

# PersonLifeEvent

Represents the life events of an individual, such as marriage, birth of a child, birthday, engagement.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### EventDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The date on which the life event occurred.

### EventDescription

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the life event.

### EventLocation

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location where the life event occurred.

    This is a compound field of type Address and combines these fields: EventLocationCity, EventLocationCountry, EventLocationGeocodeAccuracy, EventLocationLatitude, EventLocationLongitude, EventLocationPostalCode, EventLocationState, and EventLocationStreet. For more information, see [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/compound_fields_address.htm).


### EventType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The type of the life event. For example, birth, graduation, job, marriage, relocation, car, home, baby, retirement.

### ExpirationDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The the date when a life event expired.

### ExpirationDescription

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Describes why the event expired.

### IsExpired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a life event has expired.
-   **Default value**: `False`

### IsTentative

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the exact date of the event is not known.
-   **Default value**: `False`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The name of the life event.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the record owner.

### PrimaryPersonId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. ID of the person to whom the life event is related. This field cannot be updated using API.

### RelatedPersonId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person related to the primary person in a life event involving two people, such as marriage.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the source system this record was obtained from.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of this record in the source system.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [PersonLifeEventFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [PersonLifeEventHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [PersonLifeEventOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [PersonLifeEventShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.


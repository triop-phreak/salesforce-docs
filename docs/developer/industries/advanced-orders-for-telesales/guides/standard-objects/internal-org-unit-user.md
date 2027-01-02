---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f981cf6d0fda9bd787aed1a03543c6443ff6f44b3f1f23cccdf0f7cc1f0a593c
title: InternalOrgUnitUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/internal-org-unit-user.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/internal-org-unit-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5f0df70701e65db5405cb85932e8ad949851e8e1330089de985c8439e1f15ba
products:
  - Industry Solutions
---
# InternalOrgUnitUser

Represents the assignment of a User to an InternalOrganizationUnit, along with that user's mobile/field-service preferences (calendar view, distance units, visit filters) for working within that organization unit — used to model which internal or external business unit a user operates in and how the mobile experience is configured for them. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Available only in orgs with Manufacturing Cloud, Automotive Cloud, or Consumer Goods Cloud enabled, or with the relevant Account Hierarchy / B2B relationship features licensed.

## Fields

### CalendarStartTime

**Type:** time

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The time of day this user's calendar view begins by default.

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO currency code associated with this record. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### DefaultAccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The account this user defaults to when working within this organization unit.

**Relationship Name:** DefaultAccount

**Refers To:** Account

### DefaultBluetoothDvcTyp

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The default Bluetooth-connected device type this user uses for data capture in the field. Possible values are Keyboard and Scanner.

### DefaultCalendarView

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The default calendar view this user sees. Possible values are DayWithMap—Day With Map and Week.

### DistanceUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The unit of distance this user's mobile experience is displayed in. Possible values are Kilometers and Miles.

### ImageCaptureSize

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The default resolution used when this user captures images in the field. Possible values are ExtraLarge—Extra Large, Large, Medium, and Small.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The internal organization unit this user is assigned to.

**Relationship Name:** InternalOrganizationUnit

**Refers To:** InternalOrganizationUnit

### IsDefaultInternalOrgUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this is the user's default internal organization unit when the user belongs to more than one. The default value is false.

### IsDfltMobIntrOrgUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this is the user's default organization unit specifically for the mobile app experience. The default value is false.

### LandingPage

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The page this user lands on after logging in to the mobile app for this organization unit. Possible values are MainMenu—Main Menu, StoreCockpit—Store Cockpit, and UserCockpit—User Cockpit.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record or a related record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The autonumber name that uniquely identifies this record.

### OperatingHoursId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The operating hours that apply to this user within this organization unit.

**Relationship Name:** OperatingHours

**Refers To:** OperatingHours

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The user or queue that owns this record.

**Relationship Name:** Owner

**Refers To:** Group, User

### ShouldShowFriday, ShouldShowMonday, ShouldShowSaturday, ShouldShowSunday, ShouldShowThursday, ShouldShowTuesday, ShouldShowWednesday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the given day of the week is shown in this user's calendar/agenda view. The default value is false for each.

### ShouldShowRoutesOnMap

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether planned routes are displayed on this user's map view. The default value is false.

### ShouldShowTrafficInMap

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether live traffic data is displayed on this user's map view. The default value is false.

### ShouldShowVstTmInAgenda

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether visit times are displayed in this user's agenda view. The default value is false.

### ShouldShowWkNbrInCal

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether week numbers are displayed in this user's calendar view. The default value is false.

### UserId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The user this organization-unit assignment applies to.

**Relationship Name:** User

**Refers To:** User

### UserRole

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** The role(s) this user holds within this organization unit.

### VstStsFltrOpt

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The default visit-status filter applied to this user's visit list. Possible values are All and Open.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [InternalOrgUnitUserChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [InternalOrgUnitUserFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [InternalOrgUnitUserHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [InternalOrgUnitUserOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [InternalOrgUnitUserShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.

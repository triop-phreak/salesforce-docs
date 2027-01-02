---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f99aa990906d9dfb1cebe2c10471b468ee7261e60b31c9c6122dfdf220a0d428
title: Crisis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/sforce-api-objects-crisis.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/sforce-api-objects-crisis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9adb8d107e4bc1cf5aaa4e45b2d7674e5c2c3d39e990826050443b4f76141475
products:
  - Work.com
---

# Crisis

Represents a major crisis event that affects an Employee in an InternalOrganizationUnit. This object is available in API version 48.0 and later. In API version 49.0 and later, this object supports reports, criteria-based sharing rules, and history tracking, plus you can exclude individual fields from custom page layouts.

Work.com uses this object to track and describe crisis situations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

To access this object, you must be assigned a Workplace Command Center permission set license and the Provides access to Workplace Command Center features system permission.

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|CrisisType|picklist|Create, Filter, Group, Sort, Update|Required. The type or category of crisis.Possible values are:<ul><li>`Economic Crisis`</li><li>`Natural Disaster`</li><li>`Pandemic`</li><li>`War`</li></ul>|
|Description|string|Create, Filter, Group, Nillable, Sort, Update|The crisis description.|
|EndDate|date|Create, Filter, Group, Nillable, Sort, Update|The date the crisis ended.|
|LastReferencedDate|dateTime|Filter, Nillable, Sort|The timestamp for when the current user last viewed a record related to this record.|
|LastViewedDate|dateTime|Filter, Nillable, Sort|The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.|
|Name|string|Create, Filter, Group, idLookup, Sort, Update|Required. The crisis record name.|
|OwnerId|reference|Create, Defaulted on create, Filter, Group, Sort, Update|The ID of the user who currently owns this record. Default value is the user logged in to the API to perform the create operation.|
|StartDate|date|Create, Filter, Group, Sort, Update|Required. The date the crisis started.|

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- CrisisHistory (API version 49.0)

    - : History is available for tracked fields of the object.

 - CrisisOwnerSharingRule

    - : Sharing rules are available for the object.

 - CrisisShare (API version 49.0)

    - : Sharing is available for the object.




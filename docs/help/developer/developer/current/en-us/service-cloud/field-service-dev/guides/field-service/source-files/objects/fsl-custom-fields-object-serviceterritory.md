---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55a5b364411f9d3b10044219dba0c9beb7ca539ac8b67abbbd77dce8ed4cd8f8
title: ServiceTerritory Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/objects/fsl-custom-fields-object-serviceterritory.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-custom-fields-object-serviceterritory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 933bfdd5cf5aa248203827b65ce04669d5f7421293421593bb2cf182da82699f
products:
  - Field Service
---

# ServiceTerritory Custom Fields

Custom fields associated with a geographic or functional region in which field service work can be performed in Field Service.

The standard fields are documented in the [ServiceTerritory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceterritory.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Field Service managed package must be installed.

## Fields

### FSL\_\_Hide_Emergency_Map\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Controls if the Emergency Wizard map used by the Emergency Wizard global action is hidden for a service territory. This is for privacy purposes. If this is `true`, it shows a list of appointments with estimated time of arrivals instead.
- **Default value**: `false`

### FSL\_\_NumberOfServicesToDripFeed\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The drip feed rate to dispatch appointments. This is part of the drip feed dispatching feature. This value overrides the default value in the Field Service Settings page.

  For more info, view the [Drip Feed Service Appointments](https://help.salesforce.com/articleView?id=service.pfs_dispatch_drip_feed.htm&type=5) Help article.

### FSL\_\_System_Jobs\_\_c

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The list of automators for scheduling jobs associated with a single territory. Possible values are the default or custom automator names configured in the Field Service Settings page. For example, if you create an optimization automator for Los Angeles called "LA_Optimize_1", this field is populated with`LA_Optimize_1` for the LA service territory. This field is populated by the system. Don’t edit this field.for the LA service territory. This field is populated by the system. Don’t edit this field.

### FSL\_\_TerritoryLevel\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The territory hierarchy level of the polygon defining the service territory. A polygon is a custom shape drawn on the map to define the area of the territory. It can be nested inside another polygon creating a hierarchy. This field is populated by the system. Don’t edit this field.

## Internal Fields

These internal fields are used by the Field Service managed package for Street Level Routing calculations. Although they’re publicly accessible, they must only be updated by the managed package.

- FSL**Internal_SLRGeolocation**Latitude\_\_s
- FSL**Internal_SLRGeolocation**Longitude\_\_s
- FSL**Internal_SLRGeolocation**c

**See Also**

- [Salesforce Object Reference: ServiceTerritory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceterritory.htm)
- [Salesforce Help: Drip Feed Service Appointments](https://help.salesforce.com/articleView?id=service.pfs_dispatch_drip_feed.htm&type=5)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e99d880b815372c0373bd460182baac0ed8fcba89b3f2a9b5631195e8c3c8014
title: ResourceAbsence Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/objects/fsl-custom-fields-object-resourceabsence.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-custom-fields-object-resourceabsence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ba8b265a97a4d118d3b35e8defd76e5adbc8f3665760714f7cbe004ac2be123
products:
  - Field Service
---

# ResourceAbsence Custom Fields

Custom fields associated with a time period in which a service resource is unavailable to work in Field Service.

The standard fields are documented in the [ResourceAbsence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_resourceabsence.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

Field Service managed package must be installed.

## Fields

### FSL\_\_Approved\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: When this field is `true` and the **Activate approval confirmation on resource absences** setting is enabled, the resource absence appears in the dispatcher console’s Gantt chart and is considered by the scheduler. When this field is `false` and the setting is enabled, the resource absence doesn’t appear in the Gantt chart and is ignored by the scheduler.

  For more info, view the [View Resource Absences on the Gantt and Map](https://help.salesforce.com/articleView?id=service.pfs_approved_absences.htm&type=5) Help article.

- **Default value**: `false`

### FSL\_\_Duration_In_Minutes\_\_c

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The duration of the resource absence in minutes. This field is automatically populated after the resource absence is created. This is a calculated field.
- **Formula**:

  ```nolang
  IF (ISBLANK(Start), 0, (End - Start)*24*60)
  ```

### FSL\_\_EstTravelTimeFrom\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The estimated travel time from the service resource’s absence location to their home base. For this field, the absence location must have latitude and longitude coordinates and be the last location of the day. If it doesn’t have coordinates, isn’t the last location of the day, or the travel calculations are disabled, this field is 0.

### FSL\_\_EstTravelTime\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The estimated time to the service resource’s absence location from a service appointment or another resource absence location. For this field, the absence location must have latitude and longitude coordinates. If it doesn’t have latitude and longitude coordinates or the travel calculations are disabled, this field is 0.

### FSL\_\_EstimatedTravelDistanceFrom\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The estimated travel distance from the service resource’s absence location to their home base. For this field, the absence location must have latitude and longitude coordinates and be the last location of the day. If it doesn’t have coordinates, isn’t the last location of the day, or the travel calculations are disabled, this field is 0.

### FSL\_\_EstimatedTravelDistanceTo\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The estimated travel distance to service resource’s absence location from a service appointment or another resource absence location. For this field, the absence location must have latitude and longitude coordinate. If it doesn’t have latitude and longitude coordinates or the travel calculations are disabled, this field is 0.

### FSL\_\_Estimated_Travel_Time_From_Source\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The method used to calculate the travel time from the service resource’s absence location to a service appointment or another resource absence location. For this field, the absence location must have latitude and longitude coordinates and be the last location of the day. If it doesn’t have coordinates, isn’t the last location of the day, or the travel calculations are disabled, this field is `None`.
- **Possible values**:

  - `Aerial`
  - `None`
  - `Predictive`
  - `SLR`

### FSL\_\_Estimated_Travel_Time_To_Source\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The method used to calculate the travel time to this service resource’s absence location from a service appointment or another resource absence location. For this field, the absence location must have latitude and longitude coordinates. If it doesn’t have latitude and longitude coordinates or the travel calculations are disabled, this field is None.
- **Possible values**:

  - `Aerial`
  - `None`
  - `Predictive`
  - `SLR`

### FSL\_\_GanttLabel\_\_c

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The label of the resource absence in the Field Service dispatcher console’s Gantt chart and resource calendar. This replaces the resource absence’s number in the chart.

### FSL\_\_Gantt_Color\_\_c

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Hex color of the resource absence in Field Service dispatcher console’s Gantt chart and resource calendar.

### FSL\_\_Scheduling_Policy_Used\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A scheduling policy used by the scheduler for the service appointment. This policy overrides the default one in the Field Service Settings page or the one that the scheduler would otherwise select. This is used for travel calculations.

  This is a relationship field.

- **Relationship Name**: FSL**Scheduling_Policy_Used**r
- **Relationship Type**: Lookup
- **Refers To**: FSL**Scheduling_Policy**c

## Internal Fields

These internal fields are used by the Field Service managed package for Street Level Routing calculations. Although they’re publicly accessible, they must only be updated by the managed package.

- FSL**InternalSLRGeolocation**Latitude\_\_s
- FSL**InternalSLRGeolocation**Longitude\_\_s
- FSL**InternalSLRGeolocation**c

**See Also**

- [Salesforce Object Reference: ResourceAbsence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_resourceabsence.htm)
- [Salesforce Help: View Resource Absences on the Gantt and Map](https://help.salesforce.com/articleView?id=service.pfs_approved_absences.htm&type=5)

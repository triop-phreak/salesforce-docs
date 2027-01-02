---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e97d312a3f15ca10c9ebda8ee019f7ad87a391d7164aa47fecf28c951cafefc9
title: ServiceResourceCapacity Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/objects/fsl-custom-fields-object-serviceresourcecapacity.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-custom-fields-object-serviceresourcecapacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96ccbf294849d16b5c30a226c40b1f09c7b9661ba3c1a310bbf4eb61620eafd3
products:
  - Field Service
---

# ServiceResourceCapacity Custom Fields

Custom fields associated with the maximum number of scheduled hours or number of service appointments that a capacity-based service resource can complete within a specific time period.

The standard fields are documented in the [ServiceResourceCapacity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresourcecapacity.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

Field Service managed package must be installed.

## Fields

### FSL\_\_HoursInUse\_\_c

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The total number of hours of scheduled services occupied by the service resource. This is used by the Field Service dispatcher console to show how much resource capacity is used up and by the scheduler to prevent offering resources whose capacity is full. This field is updated when the scheduler runs and updates the `FSL\_\_MinutesUsed\_\_c` field. This is a calculated field.
- **Formula**:

  ```nolang
  FSL\_\_MinutesUsed\_\_c / 60
  ```

### FSL\_\_Last_Updated_Epoch\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time, in Epoch format, that the Capacity object was last updated. The Capacity object is updated when a service is scheduled on a capacity-based resource. This field is used by the Field Service dispatcher console.

### FSL\_\_MinutesUsed\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of minutes of scheduled services occupies by the service resource. This is used by the Field Service dispatcher console to show how much resource capacity is used up and by the scheduler to prevent offering resources whose capacity is full.

### FSL\_\_Work_Items_Allocated\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The number of scheduled service appointments that fill the capacity. This is used by the Field Service dispatcher console to show how much resource capacity is used up.

**See Also**

- [Salesforce Object Reference: ServiceResourceCapacity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresourcecapacity.htm)

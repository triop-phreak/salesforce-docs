---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30875a44fafcf00f91dc03e3fabb5f7e62d842e372a5bf7b90e60f1a07e210d9
title: ServiceResource Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/objects/fsl-custom-fields-object-serviceresource.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-custom-fields-object-serviceresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d2bc9c4c1461bb9c9268b6d03b6c829141a9c8f925b40178e8f8d6fa3dc587c
products:
  - Field Service
---

# ServiceResource Custom Fields

Custom fields associated with a field service technician or crew in Field Service.

The standard fields are documented in the [ServiceResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresource.htm) object reference.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

Field Service managed package must be installed.

## Fields

### FSL\_\_Efficiency\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The efficiency score or the work pace of the service resource. Enter a value from 0.1 to 10. An efficiency of 1 (default) means that the mobile worker works at a typical or average speed. An efficiency greater than 1 means that the mobile worker works faster than average. Less than 1 means that the mobile worker works slower than average.

  For more info, view the [Estimate a Service Resource’s Efficiency](https://help.salesforce.com/s/articleView?id=service.pfs_efficiency.htm&type=5) Help article.

### FSL\_\_GanttLabel\_\_c

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the service resource in the Field Service dispatcher console’s Gantt chart. This is shown under the service resource’s name in the chart.

### FSL\_\_Online_Offset\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The offset of how long the service resource is considered online since they last used or logged into the mobile app. This overrides the default value in the Field Service Settings page.

### FSL\_\_Picture_Link\_\_c

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The URL link to the customer’s picture used as the avatar in the Field Service dispatcher console’s Gantt chart. If no URL is provided here, the Gantt chart uses the user avatar.

### FSL\_\_Priority\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The priority of the service resource used to rank their appointments. The lower the number the higher the priority.

### FSL\_\_Travel_Speed\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The average aerial travel speed of the service resource used to calculate the aerial travel time. This field overrides the default value in the Field Service Settings page. The units, selected in the Field Service Settings page, are KPH or MPH. Street level routing and predictive travel calculations don’t use this field. They have their own settings.

**See Also**

- [Salesforce Object Reference: ServiceResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresource.htm)
- [Salesforce Help: Estimate a Service Resource’s Efficiency](https://help.salesforce.com/s/articleView?id=service.pfs_efficiency.htm&type=5)

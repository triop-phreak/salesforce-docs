---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e1decc86f8c630d8fe080e860909a7901b25994143a856ef8d6eaceb6b9e18d
title: ServiceAppointment Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/objects/fsl-custom-fields-object-serviceappointment.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-custom-fields-object-serviceappointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2355af31ccba5500a1cb8d040841dfc34f36589694e05b3dc1be7abb7485498
products:
  - Field Service
---

# ServiceAppointment Custom Fields

Custom fields associated with an appointment to complete work for a customer in Field Service.

The standard fields are documented in the [ServiceAppointment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceappointment.htm) object reference.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Field Service managed package must be installed.

## Fields

### FSL\_\_Appointment_Grade\_\_c

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The appointment grade of the scheduled appointment using the Appointment Booking feature.

### FSL\_\_Auto_Schedule\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the appointment is created and scheduled in the same action.

  For more info, view the [Schedule an Appointment Automatically](https://help.salesforce.com/articleView?id=service.pfs_scheduling_auto.htm&type=5) Help article.

- **Default value**: `false`

### FSL\_\_Duration_In_Minutes\_\_c

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The duration in minutes of the scheduled appointment. It calculates the time between the scheduled start and end times in minutes. This is a calculated field.
- **Formula**:

  ```nolang
  IF (ISBLANK(SchedStartTime), 0,
  (SchedEndTime - SchedStartTime)*24*60)
  ```

### FSL\_\_Emergency\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the Emergency Wizard global action schedules the appointment. If true, the service appointment has an emergency icon in the Field Service dispatcher console’s Gantt chart.
- **Default value**: `false`

### FSL\_\_GanttColor\_\_c

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Hex color of the service appointment in the Field Service dispatcher console’s Gantt chart and the resource calendar.

### FSL\_\_GanttIcon\_\_c

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: A custom icon for the service appointment that appears in the Gantt chart, map, and appointment list. This helps dispatchers quickly identify appointment characteristics. For example, use a custom icon to indicate that an appointment is for a VIP or first-time customer. The format is a URL ending in an image suffix, such as .png or .gif. The image is scaled to 16 x 16 pixels.

  For more info, view the [Create Custom Appointment Icons](https://help.salesforce.com/articleView?id=service.pfs_gantt_icons.htm&type=5) Help article.

### FSL\_\_GanttLabel\_\_c

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The label of the scheduled service appointment in the Field Service dispatcher console’s Gantt chart. This replaces the service appointment number in the chart.

### FSL\_\_Gantt_Display_Date\_\_c

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The Gantt Display Date filter in the date field dropdown menu in the Field Service dispatcher console to control which appointments are visible in the appointment list. When a service appointment’s Gantt Display Date falls within the Gantt time frame, the appointment is visible on the Gantt. For example, if a maintenance appointment must be completed within the next six months, you can set the date so that you see it on the Gantt every day. You can set up this field to update an important appointment’s Gantt Display Date to today’s date on a daily basis.

  For more info, view the [Control Which Appointments Appear in the Dispatcher Console](https://help.salesforce.com/articleView?id=service.pfs_horizon.htm&type=5) Help article.

### FSL\_\_InJeopardyReason\_\_c

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The reason for when the service appointment is in jeopardy. Use this field only when the `FSL\_\_InJeopardy\_\_c` status is `true`. You can add custom picklist values.
- **Possible values**:

  - `Delayed Finish`
  - `Delayed Start`
  - `Due Date Approaching`
  - `No Response`
  - `Rejected by Contractor`

### FSL\_\_InJeopardy\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines if a service appointment is in jeopardy. This helps dispatchers gain visibility to service appointments at risk. A user can manually set the service appointment status to **In Jeopardy** or this can be done automatically using, for example, process builders or triggers.
- **Default value**: `false`

### FSL\_\_IsFillInCandidate\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines if this service appointment is considered as a candidate when filling in a schedule with the Fill-In Schedule feature. If a service appointment’s parent record is a work order or work order line item, the parent record’s `FSL\_\_IsFillInCandidate\_\_c` field must also be set to `true` for the appointment to be a candidate. Alternatively, instead of using this field, you can create a custom checkbox field, including formula fields, to evaluate whether this appointment is considered as a candidate. This can be done through the Field Service Settings page

  For more info, view the [Fill Schedule Gaps](https://help.salesforce.com/articleView?id=service.pfs_fill_schedule.htm&type=5) Help article.

- **Default value**: `true`

### FSL\_\_IsMultiDay\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines if this service appointment spans over multiple days. Alternatively, instead of using this field, you can create a checkbox formula field through the Field Service Settings page to evaluate whether it spans over multiple days or not.

  For more info, view the [Enable Multiday Service Appointments](https://help.salesforce.com/articleView?id=service.pfs_multiday.htm&type=5) Help article.

- **Default value**: `false`

### FSL\_\_Pinned\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines if this service appointment is pinned to the Field Service dispatcher console’s Gantt chart. Pinned service appointments can’t be manually dragged or automatically scheduled by any scheduling operation. Pinned service appointments have a lock icon in the Field Service dispatcher console’s Gantt chart.
- **Default value**: `false`

### FSL\_\_Prevent_Geocoding_For_Chatter_Actions\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines if the service appointment’s BeforeUpdate Platform Apex trigger disables the Chatter Actions’s geolocation cleanup on address change. When this field is set to `true`, it prevents Chatter Actions to geocode the address and waits until Field Service does it after the address changes. This field is set to `false` after the cleanup completes.
- **Default value**: `false`

### FSL\_\_Schedule_Mode\_\_c

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Unrestricted picklist, Sort, Update
- **Description**: The type of the scheduling operation. For example, when not using Enhanced Scheduling and Optimization, if the service appointment is scheduled using drag and drop, the value is `Manual`. If the service appointment is scheduled using the Appointment Booking feature, the value is `Automatic`. When using Enhanced Scheduling and Optimization, if the service appointment is scheduled using drag and drop, the value is `Drag and Drop`. If the service appointment is scheduled using the Appointment Booking feature, the value is `Schedule`. This field is populated by the system. Don't edit this field.

  Additional values for each scheduling operation, available only with Enhanced Scheduling and Optimization:

  - `Drag and Drop`
  - `Schedule`
  - `Global Optimization`
  - `In-Day Optimization`
  - `Resource Optimization`

- **Default value**: `None`
- **Possible values**:

  - `Automatic`
  - `Manual`
  - `None`
  - `Optimization`

### FSL\_\_Schedule_over_lower_priority_appointment\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether you can schedule critical service appointments over lower priority appointments.

  For more info, view the [Schedule Appointments Using Priorities](https://help.salesforce.com/articleView?id=service.pfs_scheduling_priority.htm&type=5) Help article.

- **Default value**: `false`

### FSL\_\_Scheduling_Policy_Used\_\_c

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A scheduling policy used by the scheduler for the service appointment. If you edit this field, the policy overrides the default one on the Field Service Settings page. If this field is empty, the field populates with the policy used by the scheduler after the service appointment gets scheduled.

  This is a relationship field.

- **Relationship Name**: FSL**Scheduling_Policy_Used**r
- **Relationship Type**: Lookup
- **Refers To**: FSL**Scheduling_Policy**c

### FSL\_\_UpdatedByOptimization\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines if the service appointment is updated by the optimizer. This field is populated by the system. Don't edit this field.
- **Default value**: `false`

### FSL\_\_Use_Async_Logic\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines if the scheduling features related to the service appointment run asynchronously. If you use UI features, such as the Appointment Booking global action, the managed package takes care of this async response for you.
- **Default value**: `false`

### FSL\_\_Virtual_Service_For_Chatter_Action\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the service appointment is a candidate or dummy appointment (`true`) or not (`false`). If the value is `true`, consider this field in your custom logic to determine whether to process or ignore the appointment. This field is populated by the system. Don't edit this field.

  The system sets this field to `true` for temporary dummy service appointments created when you open the [Book Appointment](https://developer.salesforce.com/docs/service/field-service-dev/guide/actions-obj-scheduleserviceappointment.html) or [Candidates]() action. These appointments are deleted after the action loads. If the action is interrupted, dummy records might remain and can be deleted by filtering for this field set to `true`. Running the action on an existing service appointment doesn't change the field's value.

- **Default value**: `false`

## Internal Fields

These internal fields are used by the Field Service managed package for Street Level Routing calculations. Although they’re publicly accessible, they must only be updated by the managed package.

- FSL**InternalSLRGeolocation**Latitude\_\_s
- FSL**InternalSLRGeolocation**Longitude\_\_s
- FSL**InternalSLRGeolocation**c

**See Also**

- [Salesforce Object Reference: ServiceAppointment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceappointment.htm)
- [Salesforce Help: Schedule an Appointment Automatically](https://help.salesforce.com/articleView?id=service.pfs_scheduling_auto.htm&type=5)
- [Salesforce Help: Create Custom Appointment Icons](https://help.salesforce.com/articleView?id=service.pfs_gantt_icons.htm&type=5)
- [Salesforce Help: Control Which Appointments Appear in the Dispatcher Console](https://help.salesforce.com/articleView?id=service.pfs_horizon.htm&type=5)
- [Salesforce Help: Fill Schedule Gaps](https://help.salesforce.com/articleView?id=service.pfs_fill_schedule.htm&type=5)
- [Salesforce Help: Enable Multiday Service Appointments](https://help.salesforce.com/articleView?id=service.pfs_multiday.htm&type=5)
- [Salesforce Help: Schedule Appointments Using Priorities](https://help.salesforce.com/articleView?id=service.pfs_scheduling_priority.htm&type=5)
- - [Salesforce Help: Schedule Appointments from the Record Feed](https://help.salesforce.com/s/articleView?id=service.pfs_booking.htm&type=5)

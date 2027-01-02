---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51a47e1edeb227fb0fbac759cb5fc1873609045ed10c26819b4a8e5430dd3ff8
title: "Code Examples: Dispatcher Console Custom Actions"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-code-samples-dispatcher.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-code-samples-dispatcher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1f546f0fc2d73c2cd7f3662e717f83251ec43bfc4adf52595e23e04dad4efbd
products:
  - Field Service
---

# Code Examples: Dispatcher Console Custom Actions

Learn how to configure Apex classes or Visualforce pages that you want to link to a custom action in the dispatcher console.

Custom actions can either call an Apex class or open a Visualforce page, and can be run on records in several areas of the dispatcher console. To learn how to create custom actions, see [Create Custom Actions for the Dispatcher Console](https://help.salesforce.com/articleView?id=pfs_create_custom_actions.htm).

**note:** All Apex classes implementing the quick action interfaces must be declared as Global to be accessible from the dispatcher console.

## Creating Apex Classes

When you create an Apex class to link to a dispatcher console custom action, implement one of the following three interfaces in your class.

| Interface                             | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CustomGanttServiceResourceAction`    | For actions on service resources. The parameters are the service resource record ID, the service territory member record ID reflected on the Gantt, and the start and end dates of the current Gantt view. No additional parameters are included. Use the following format: `String action(Id resourceId, Id stmId, Datetime strGanttStartDate, Datetime strGanttEndDate, Map<String, Object> additionalParameters)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `CustomGanttServiceAppointmentAction` | For actions on service appointments. The parameters are the service appointment record IDs—used for bulk actions—and the start and end dates of the current Gantt view. No additional parameters are included. The `Map<String, Object> additionalParameters` input parameter is reserved for future use but must be included to run the code. Use the following format: `String action(List<Id> serviceAppointmentsIds, Datetime strGanttStartDate, Datetime strGanttEndDate, Map<String, Object> additionalParameters)` When this action is implemented, multiple service appointments can be returned. In your method, we recommend creating an `if` statement to check how many IDs are returned. First, validate that at least one ID was returned: `serviceAppointmentsIds.size()>1`. Then, you can take different actions depending on whether 0, 1, or more appointment IDs were returned. |
| `CustomGanttResourceAbsenceAction`    | For actions on resource absences. The parameters are the resource absence record ID, the absence type (‘na’ or ‘break’), and the start and end dates of the current Gantt view. No additional parameters are included. The `Map<String, Object> additionalParameters` input parameter is reserved for future use but must be included to run the code. Use the following format: `String action(Id absenceId, String absenceType, Datetime strGanttStartDate, Datetime strGanttEndDate, Map<String, Object> additionalParameters)`                                                                                                                                                                                                                                                                                                                                                                 |

These functions must be global and require that a string be returned. If the string isn’t empty, it is used in the Gantt notification shown when a user clicks the related action.

**note:** Use the [Datetime class](https://developer.salesforce.com/docs/atlas.en-us.248.0.apexref.meta/apexref/apex_methods_system_datetime.htm) for all date and time calculations.

**Code Example: Service Resource Custom Action**

This action creates a resource absence of type Non Availability for the selected service resource that spans the days visible on the Gantt.

```apex
global class BlockResourceVisibleTime implements FSL.CustomGanttServiceResourceAction {

    global String action(Id resourceId, Id stmId, Datetime ganttStartDate, Datetime ganttEndDate, Map<String, Object> additionalParameters) {

        ResourceAbsence na = new ResourceAbsence();

        // get Resource Absence record type - NA
        RecordType recordTypeNA = [
            SELECT
                Id, SobjectType, Name
            FROM
                RecordType
            WHERE
                DeveloperName =: 'Non_Availability'
                AND
                SObjectType =: ResourceAbsence.getSobjectType().getDescribe().getName()
            ];

        na.RecordTypeId = recordTypeNA.Id;
        na.ResourceId = resourceId;
        na.FSL__Approved__c = true;
        na.Start = ganttStartDate;
        na.End = ganttEndDate;

        insert na;

        ServiceResource resource = [SELECT Name FROM ServiceResource WHERE Id =: resourceId];

        return 'Blocked availability to ' + resource.Name + ' from ' + ganttStartDate.format() + ' to ' + ganttEndDate.format();

    }

}
```

**Code Example: Service Appointment Custom Action**

This action toggles the In Jeopardy field between True and False.

```apex
global class toggleServiceAppointmentJeopardy implements FSL.CustomGanttServiceAppointmentAction {

    global String action(List<Id> serviceAppointmentsIds, Datetime ganttStartDate, Datetime ganttEndDate, Map<String, Object> additionalParameters) {

        List<ServiceAppointment> saList = [SELECT FSL__InJeopardy__c, AppointmentNumber FROM ServiceAppointment WHERE Id in : serviceAppointmentsIds];
        String reply = '';
        List<String> saNames = new List<String>();

        for (ServiceAppointment s : saList) {
            s.FSL__InJeopardy__c = !s.FSL__InJeopardy__c;
            saNames.add(s.AppointmentNumber);
        }

        upsert saList;

        reply = String.join(saNames, ', ');
        return 'Service Appointments successfully processed: ' + reply;
    }

}
```

**Code Example: Resource Absence Custom Action**

For resource absences of type NA, this action creates a duplicate absence on the following day.

```apex
global class copyAbsenceToNextDay implements FSL.CustomGanttResourceAbsenceAction {

    global String action(Id absenceId, String absenceType, Datetime ganttStartDate, Datetime ganttEndDate, Map<String, Object> additionalParameters) {

        ResourceAbsence resourceAbsence = [SELECT Id, AbsenceNumber, Start, End, ResourceId, RecordTypeId, FSL__Approved__c FROM ResourceAbsence WHERE Id =: absenceId LIMIT 1];

        ResourceAbsence raClone = resourceAbsence.clone(false, true, false, false);
        raClone.Start = resourceAbsence.Start.addDays(1);
        raClone.End = resourceAbsence.End.addDays(1);
        raClone.ResourceId = resourceAbsence.ResourceId;
        raClone.RecordTypeId = resourceAbsence.RecordTypeId;
        raClone.FSL__Approved__c = true;
        insert raClone;

        return 'Resource Absence successfully copied.';
    }

}

```

## Creating Visualforce Pages

When you create a Visualforce page, use the following GET parameters.

| For actions on...    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Service appointments | Use the following format: `services [if multiple], id (comma delimited if multiple), start (current Gantt start date, string), end (current Gantt end date, string)` Example for a Visualforce page used to update a single service appointment: `?id=08p4E000000Kj5hQAC&​start=5-7-2018&end=5-8-2018` Example for a Visualforce page used to update multiple service appointments: `?services=08p4E000000Kj5hQAC,08p4E000430Kj5hAPP&​start=5-7-2018&end=5-8-2018` |
| Service resources    | Use the following format: `id, stm (ID of service resource’s current service territory member record), start (current Gantt start date, string), end (current Gantt end date, string)` Example: `?id=0Hn4E0000001OMQSA2&​stm=0Hu4E0000005cpPSAQ&start=5-7-2018&​end=5-8-2018`                                                                                                                                                                                      |
| Resource absences    | Use the following format: `id, type (’break’ or ‘na’), start (current Gantt start date, string), end (current Gantt end date, string)` Example: `?id=0Hw4E00000091HSSAY&​type=break&start=5-7-2018&​end=5-8-2018`                                                                                                                                                                                                                                                  |


To close the Visualforce lightbox from your code, use: `parent.postMessage('closeLightbox','*');`

**note:** Custom dispatcher console actions can’t open Visualforce pages that are part of a managed package.

**See Also**

- [Create Custom Actions for the Dispatcher Console](https://help.salesforce.com/articleView?id=pfs_create_custom_actions.htm)

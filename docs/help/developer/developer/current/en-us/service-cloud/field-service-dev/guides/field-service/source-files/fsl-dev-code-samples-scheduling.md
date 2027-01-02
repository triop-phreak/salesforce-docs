---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b48f3f351b9d0c73a40ac8e81e4c129075ec5787da7c3f257e740687f3d4847
title: "Code Examples: Scheduling Console Custom Actions"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-code-samples-scheduling.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-code-samples-scheduling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aca75ae430e54bfa6966251e6e164b409ac326ac14f45f4ea908f066059ae42d
products:
  - Field Service
---

# Code Examples: Scheduling Console Custom Actions

Learn how to configure Lightning web components, flows, Apex classes, or Visualforce pages that you can link to a custom action in the Scheduling Console.

Custom actions can run on records in several areas of the Scheduling Console. To learn how to create custom actions, see [Custom Actions in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&type=5).

## Create Lightning Web Components

When you create a Lightning web component to link to a Scheduling Console custom action, set `isExposed` to true. The custom action picker only lists exposed components. In the action, the component name is `c:componentName` for a component in your org, or `namespace:componentName` for a component in a managed package.

The console sets these public properties. Declare each one you read with `@api`. A property that does not apply to the action is undefined. Dates are ISO-8601 strings, for example `2024-02-01T00:00:00.000Z`.

One selected record uses the single-record properties. With more than one service resource or resource absence selected, the first record is still set on the single-record property, and every selected record is also set on the list property, in the same order.

| **Property**            | **Description**                                                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `serviceAppointmentIds` | Service appointment record IDs. Set for an action on service appointments.                                                                |
| `resourceId`            | Service resource record ID. With several resources selected, this is the first one.                                                       |
| `stmId`                 | Service territory member record ID for `resourceId`.                                                                                      |
| `resourceIds`           | Every selected service resource ID, in order. Set only when more than one is selected. `resourceIds[i]` matches `stmIds[i]`.              |
| `stmIds`                | Service territory member ID for each `resourceIds` entry. Null when that resource has no service territory member.                        |
| `absenceId`             | Resource absence record ID. With several absences selected, this is the first one.                                                        |
| `absenceIds`            | Every selected resource absence ID, in order. Set only when more than one is selected.                                                    |
| `absenceType`           | `na` or `break`. Several selected absences are always na. A break cannot be multi-selected.                                               |
| `polygonId`             | Saved map polygon record ID. Set when a service appointment action runs from that polygon. A polygon that hasn’t been saved isn’t passed. |
| `ganttStartDate`        | Start of the current Gantt view.                                                                                                          |
| `ganttEndDate`          | End of the current Gantt view.                                                                                                            |
| `objectType`            | `ServiceAppointment`, `ServiceResource`, or `ResourceAbsence`.                                                                            |

To close the modal or the side panel, fire `closeLightbox` with bubbles and `composed` set to true.

**note:** An exposed component must include at least one target in its `.js-meta.xml` file, such as `lightning**AppPage, lightning**RecordPage, or lightning\_\_HomePage`. The Scheduling Console doesn’t use that target. It only requires isExposed to be true.

**Code Example: Lightning Web Component**

This component shows the records the dispatcher selected. With one service resource it shows `resourceId`. With several, it shows `resourceIds`. The same pattern applies to service appointments and resource absences.

```apex
<template>
    <div class="slds-p-around_medium">
        <p>{summary}</p>
        <lightning-button label="Close" onclick={handleClose}></lightning-button>
    </div>
</template>

import { LightningElement, api } from 'lwc';

export default class SchedulingConsoleActionSample extends LightningElement {
    @api serviceAppointmentIds;
    @api resourceId;
    @api stmId;
    @api resourceIds;
    @api stmIds;
    @api absenceId;
    @api absenceIds;
    @api absenceType;
    @api polygonId;
    @api ganttStartDate;
    @api ganttEndDate;
    @api objectType;

    get summary() {
        const ids = this.serviceAppointmentIds || this.resourceIds || this.absenceIds;
        const selected = ids ? ids.join(', ') : (this.resourceId || this.absenceId || '');
        return this.objectType + ': ' + selected;
    }

    handleClose() {
        this.dispatchEvent(new CustomEvent('closeLightbox', { bubbles: true, composed: true }));
    }
}

```

```apex
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>66.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Scheduling Console Action Sample</masterLabel>
    <targets>
        <target>lightning__AppPage</target>
        <target>lightning__RecordPage</target>
        <target>lightning__HomePage</target>
    </targets>
</LightningComponentBundle>

```

## Create Flows

When you create a flow to link to a Scheduling Console custom action, create input variables with the API names below. Mark each one Available for Input. The console sets `ganttStartDate`, `ganttEndDate`, and `additionalParameters` on every flow, and it sets the record variables for that action’s object. A flow fails if the console sends a variable the flow doesn’t declare.

Dates are Text values in ISO-8601 format, for example `2024-02-01T00:00:00.000Z`. Don’t use a Date or Date/Time variable for them.

| **Variable**            | **Type**                   | **Description**                                                                                                    |
| ----------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `ganttStartDate`        | Text                       | Start of the current Gantt view. Set on every flow.                                                                |
| `ganttEndDate`          | Text                       | End of the current Gantt view. Set on every flow.                                                                  |
| `additionalParameters`  | Text                       | JSON string. Set on every flow. `{}` when the action adds no extra values.                                         |
| `serviceAppointmentIds` | Text collection            | Service appointment IDs. Set only when at least one appointment is selected.                                       |
| `resourceId`            | Text                       | Service resource ID. With several resources selected, this is the first one.                                       |
| `stmId`                 | Text                       | Service territory member ID for `resourceId`.                                                                      |
| `absenceId`             | Text                       | Resource absence ID. With several absences selected, this is the first one.                                        |
| `absenceType`           | Text                       | `na` or `break`.                                                                                                   |
| `result`                | Text, Available for Output | Autolaunched flows only. The Gantt shows this text. If it’s blank, the console shows the standard success message. |

`resourceId`, `stmId`, and `absenceId` still receive the first selected record when several records are selected. The full lists are inside `additionalParameters`, not in their own flow variables.

| **When the dispatcher**                                    | **additionalParameters**                                           |
| ---------------------------------------------------------- | ------------------------------------------------------------------ |
| Selects more than one service resource                     | `{"resourceIds":["0Hn...","0Hn..."],"stmIds":["0Hu...","0Hu..."]}` |
| Selects more than one resource absence                     | `{"absenceIds":["0Hw\...","0Hw\..."]}`                             |
| Runs a service appointment action from a saved map polygon | `{"polygonId":"a0W\..."}`                                          |

`resourceIds` and `stmIds` are in the same order and include the first resource. An `stmIds` entry is null when that resource has no service territory member. For several resource absences, `absenceType` remains `na`. `polygonId` is the polygon record ID.

**Code Example: Autolaunched Flow**

Create an autolaunched flow. Add the Text variables `resourceId`, `stmId`, `ganttStartDate`, `ganttEndDate`, and `additionalParameters`, each Available for Input. Add a Text variable named result, Available for Output. Assign `result` from this formula:

```apex
"resource=" & {!resourceId} & " params=" & {!additionalParameters}

```

Started with `resourceId 0Hn000000000001 and additionalParameters {"resourceIds":["0Hn1","0Hn2"],"stmIds":["0Hu1","0Hu2"]}`, the flow finishes with:

```apex
resource=0Hn000000000001 params={"resourceIds":["0Hn1","0Hn2"],"stmIds":["0Hu1","0Hu2"]}

```

The same flow also accepts `serviceAppointmentIds` as a Text collection. A service appointment action sets that collection only when the dispatcher selected at least one appointment. A screen flow uses these same input variables and shows them on a screen instead of assigning `result`.

## Creating Apex Classes

When you create an Apex class to link to a scheduling console custom action, implement one of the following three interfaces in your class.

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

**note:** Custom scheduling console actions can’t open Visualforce pages that are part of a managed package.

**See Also**

- [Custom Actions in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&type=5)

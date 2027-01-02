---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 101878098c9e12d402e6cc81e927c5bef25a14c5e8ae30db5ee2f44cb46be0dd
title: FSL Apex Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/apex-namespace-fsl.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-namespace-fsl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c9463f209085cbc8213d78864a3d0d6becf710456bd1da492b67ac4fcd68068
products:
  - Field Service
---

# FSL Apex Namespace

The Field Service (FSL) namespace contains all classes, methods, Visualforce pages, and custom objects within the Field Service managed package. To allow access to namespace elements, assign the FSL custom permission set that's appropriate for the user's persona. For example, to allow a user to book appointments, assign the FSL Agent custom permission set.

- **[AdvancedGapMatrix Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/advancedgapmatrix/apex-class-fsl-advancedgapmatrix.md#advancedgapmatrix-class)**


    Represents a matrix of service resource IDs and graded time slots. An instance of this class is used only within the context of the results returned by the `GradeSlotsService` class.

- **[AppointmentBookingService Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/appointmentbookingservice/apex-class-fsl-appointmentbookingservice.md#appointmentbookingservice-class)**


    Represents the appointment booking scheduling process in field service. Appointment booking returns the available slots for a service appointment, while considering scheduling policies, work rules, and service objectives. For example, we can schedule an appointment tomorrow between 9 and 11 AM, or next Monday between 4 and 6 PM.

- **[AppointmentBookingSlot Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/appointmentbookingslot/apex-class-fsl-appointmentbookingslot.md#appointmentbookingslot-class)**


    Represents a booking slot available for a given service appointment. An instance of this class is part of the results returned by the `AppointmentBookingService` and `GradeSlotsService` classes.

- **[GlobalAPIS Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/globalapis/apex-class-fsl-globalapis.md#globalapis-class)**


    Use the `GlobalAPIS` class to manage status transitions in Service Appointments. It works with the `StatusTransition` class to define and control which status changes are allowed.

- **[GradeSlotsService Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/gradeslotsservice/apex-class-fsl-gradeslotsservice.md#gradeslotsservice-class)**


    Represents the results shown in the Candidates quick action. Use the `GradeSlotsService` class to evaluate all possible slots where a given service appointment can be scheduled.

- **[AppointmentInsightsResult Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentinsightsresult.html)**


    Represents the response returned by the [`getAppointmentInsights`](https://developer.salesforce.com/docs/service/field-service-dev/guide/scheduleservice/apex-class-fsl-scheduleservice.md#getappointmentinsights) method. AppointmentInsightsResult includes details about why a service appointment can’t be added to the Gantt, including resource availability, blocked slots, and applicable blocking rules.

- **[BlockingRule Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/blockingrule/apex-class-fsl-blockingrule.md)**


    Represents a global class that holds an array of blocking rules. . `BlockingRule` is a required parameter for [`AppointmentInsightsResult`](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-appointmentinsightsresult.html), which is the response class for the [`getAppointmentInsights`](https://developer.salesforce.com/docs/service/field-service-dev/guide/scheduleservice/apex-class-fsl-scheduleservice.md#getappointmentinsights) method of [`ScheduleService`](https://developer.salesforce.com/docs/service/field-service-dev/guide/scheduleservice/apex-class-fsl-scheduleservice.md#scheduleservice-class).

- **[GroupData Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/groupdata/apex-class-fsl-groupdata.md#groupdata-class)**


    Represents a global class that combines a group policy ID and a list of service territory IDs. `GroupData` is a required input parameter for [`FSL.ScheduleJobsApi.getJob.setTerritory`](https://developer.salesforce.com/docs/service/field-service-dev/guide/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#setterritory).

- **[OAAS Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/oaas/apex-class-fsl-oaas.md#oaas-class)**


    Contains all the methods used in the available optimization services, such as global or in-day optimizations, reshuffle operations, and resource schedule optimizations.

- **[OAASRequest Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/oaasrequest/apex-class-fsl-oaasrequest.md#oaasrequest-class)**


    Represents the request sent in the `OAAS.Optimize()` method. This class contains all the details of a global optimization call.

- **[PolygonUtils Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/polygonutils/apex-class-fsl-polygonutils.md#polygonutils-class)**


    Represents the result of using the `getTerritoryIdByPolygons` method to return a service territory record ID using latitude and longitude geolocation values.

- **[RecurringAppointmentsManager Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md#recurringappointmentsmanager-class)**


    Represents the result of using the [`getRecurringAppointmentSlots`](https://developer.salesforce.com/docs/service/field-service-dev/guide/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md#getrecurringappointmentsslots) method to return a pattern of appointments that recur weekly.

- **[RecurringPattern Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/recurringpattern/apex-class-fsl-recurringpattern.md#recurringpattern-class)**


    Represents a global sharing class that is a required parameter for [`RecurringAppointmentsManager`](https://developer.salesforce.com/docs/service/field-service-dev/guide/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md#recurringappointmentsmanager-class) to return a pattern of appointments that recur weekly.

- **[RecurringSequence Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-recurringsequence.html)**


    Represents the result of using the [`getRecurringAppointmentsSlots`](https://developer.salesforce.com/docs/service/field-service-dev/guide/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md#getrecurringappointmentsslots) method to return a pattern of appointments that recur daily, weekly, or monthly.

- **[ResourceScheduleData Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/resourcescheduledata/apex-class-fsl-resourcescheduledata.md#resourcescheduledata-class)**


    Contains all the details of a service resource’s available slots for a given service appointment. An instance of this class is used only within the context of the results returned by the `AdvancedGapMatrix` class.

- **[ScheduleJobsApi Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#schedulejobsapi-class)**


    Represents configurations to the Territory tab that is available for all scheduled jobs that are categorized under Enhanced Optimization.

- **[ScheduleResult Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/scheduleresult/apex-class-fsl-scheduleresult.md#scheduleresult-class)**


    Represents the result of scheduling a service appointment that is returned by the `ScheduleService.schedule` method.

- **[ScheduleService Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/scheduleservice/apex-class-fsl-scheduleservice.md#scheduleservice-class)**


    Represents the scheduling of a given service appointment in the best available slot based on the applied scheduling policy.

- **[SchedulingOption Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/schedulingoption/apex-class-fsl-schedulingoption.md#schedulingoption-class)**


    Provides the details of an individual slot available for scheduling. Represents a run-time object used within the context of the results returned in the `AdvancedGapMatrix` class.

- **[StatusTransition Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/statustransition/apex-class-fsl-statustransition.md#statustransition-class)**


    Represents a global data transfer object that defines the scheduling of a Service Appointment in the best available time slot based on the applied scheduling policy.

- **[TimeInterval Class](https://developer.salesforce.com/docs/service/field-service-dev/guide/timeinterval/apex-class-fsl-timeinterval.md#timeinterval-class)**


    Holds an interval’s start and end times. An instance of this class is used when capturing the start and end times of a scheduling horizon, during which a scheduling process runs. It considers scheduled jobs and is also used to represent the start and end times of an appointment slot or window.

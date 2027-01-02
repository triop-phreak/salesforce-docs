---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8adb71c861927a1172c2e64598b7bae51cdf6787dc00449894854cc88db6e58
title: LxScheduler Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-lxscheduler/apex-namespace-lxscheduler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-lxscheduler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5eae20ca1bc8e70c2f3d7625b1ef8ff1269ce961139401f848c4f2e097f0bdb
products:
  - Salesforce Platform
---

# LxScheduler Namespace

The `LxScheduler` namespace provides an interface and classes for integrating Salesforce Scheduler with external calendars.

The following are the classes and the interface in the `LxScheduler` namespace.

-   **[GetAppointmentCandidatesInput Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/getappointmentcandidatesinput/apex-class-lxscheduler-getappointmentcandidatesinput.md#getappointmentcandidatesinput-class)**  


    Contains information about the available service resources (appointment candidates) based on work type group and service territories.

-   **[GetAppointmentCandidatesInputBuilder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/getappointmentcandidatesinputbuilder/apex-class-lxscheduler-getappointmentcandidatesinputbuilder.md#getappointmentcandidatesinputbuilder-class)**  


    Contains methods to build an instance of the `lxscheduler.GetAppointmentCandidatesInput` class.

-   **[GetAppointmentSlotsInput Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/getappointmentslotsinput/apex-class-lxscheduler-getappointmentslotsinput.md#getappointmentslotsinput-class)**  


    Contains information about the available appointment time slots for a resource based on given work type group and territories.

-   **[GetAppointmentSlotsInputBuilder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/getappointmentslotsinputbuilder/apex-class-lxscheduler-getappointmentslotsinputbuilder.md#getappointmentslotsinputbuilder-class)**  


    Contains methods to build an instance of the `lxscheduler.GetAppointmentSlotsInput` class.

-   **[SchedulerResources Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/schedulerresources/apex-class-lxscheduler-schedulerresources.md#schedulerresources-class)**  


    Contains methods that holds the business logic to get resources availability.

-   **[SkillRequirement Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/skillrequirement/apex-class-lxscheduler-skillrequirement.md#skillrequirement-class)**  


    Contains information about the set of skills that are required to complete a particular task for a work type.

-   **[SkillRequirementBuilder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/skillrequirementbuilder/apex-class-lxscheduler-skillrequirementbuilder.md#skillrequirementbuilder-class)**  


    Contains methods to build an instance of the `lxscheduler.SkillRequirement` class.

-   **[WorkType Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/worktype/apex-class-lxscheduler-worktype.md#worktype-class)**  


    Contains information about the type of work to be performed.

-   **[WorkTypeBuilder Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/worktypebuilder/apex-class-lxscheduler-worktypebuilder.md#worktypebuilder-class)**  


    Contains methods to build an instance of the `lxscheduler.WorkType` class.

-   **[ServiceResourceScheduleHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/serviceresourceschedulehandler/apex-interface-lxscheduler-serviceresourceschedulehandler.md#serviceresourceschedulehandler-interface)**  


    Allows an implementing class to check external calendar events to find already booked time slots for the requested service resources. This interface is part of Salesforce Scheduler.

-   **[ServiceAppointmentRequestInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/serviceappointmentrequestinfo/apex-class-lxscheduler-serviceappointmentrequestinfo.md#serviceappointmentrequestinfo-class)**  


    Represents the list of parameters that are passed to the ServiceResourceScheduleHandler interface. This class is implemented internally by Apex.

-   **[ServiceResourceInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/serviceresourceinfo/apex-class-lxscheduler-serviceresourceinfo.md#serviceresourceinfo-class)**  


    Contains information about a service resource.

-   **[ServiceResourceSchedule Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/serviceresourceschedule/apex-class-lxscheduler-serviceresourceschedule.md#serviceresourceschedule-class)**  


    Use this class to pass results from your implemented Apex class to the ServiceResourceScheduleHandler interface methods.

-   **[UnavailableTimeslot Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/unavailabletimeslot/apex-class-lxscheduler-unavailabletimeslot.md#unavailabletimeslot-class)**  


    Use this class to pass the unavailable time slots to the lxscheduler.ServiceResourceSchedule class. Timezones that differ across operating hours are handled and results are always returned in UTC.


**See Also**  


-   [Apex Interface Implementation Limitations and Error Codes](https://help.salesforce.com/s/articleView?id=platform.ls_ext_cal_integration_troubleshooting.htm&type=5)


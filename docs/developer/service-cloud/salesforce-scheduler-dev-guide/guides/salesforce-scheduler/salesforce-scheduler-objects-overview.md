---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eef9c93c3414c023436e0a8e230ce31bc34320ced2e8654fa8c6e959bb33d2f0
title: Salesforce Scheduler Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/salesforce-scheduler-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/salesforce-scheduler-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35194e2d4f8793d0e0155ff18d8ca7a9b2569d6c519e048ca212d61b0510ec07
products:
  - Scheduler
---

# Salesforce Scheduler Standard Objects

Salesforce Scheduler gives you access to a suite of standard objects that you can find in Setup and as tabs in Salesforce. Salesforce Scheduler shares these objects with Field Service. These objects make up the core Salesforce Scheduler features, including appointments.

Salesforce Scheduler is available for an extra cost in Lightning Experience.

Available in: Enterprise, Unlimited, Performance, and Developer editions.

The following is a list of standard objects currently available within the Salesforce Scheduler platform.

-   **[AppointmentCategory](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-appointmentcategory.md)**  


    Represents the category of work types and shifts. This object is available in API version 58.0 and later.

-   **[AppointmentInvitation](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-appointmentinvitation.md)**  


    Represents information about an appointment invitation that’s created for customers who can use it for booking appointments. This object is available in API version 55.0 and later.

-   **[AppointmentInvitee](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-appointmentinvitee.md)**  


    Represents information about the participant and resources required for creating an appointment invitation URL. This object is available in API version 55.0 and later.

-   **[AssignedResource](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-assignedresource.md)**  


    Represents a service resource who is assigned to a service appointment in Salesforce Scheduler. Assigned resources appear in the Assigned Resources related list on service appointments. This object is available in API version 38.0 and later.

-   **[Holiday](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-holiday.md)**  


    Represents the fields in the Holiday object that are used by Salesforce Scheduler. A holiday is a period during which your service resource is unavailable for appointment scheduling.

-   **[OperatingHours](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-operatinghours.md)**  


    Represents the hours in which a service territory, service resource, or account is available for work in Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[ResourcePreference](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-resourcepreference.md)**  


    Represents an account’s preference for a specified service resource.

-   **[ResourceAbsence](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-resourceabsence.md)**  


    Represents a time period in which a service resource is unavailable to work in Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[ServiceAppointment](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-serviceappointment.md)**  


    Represents an appointment booked through Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[ServiceAppointmentAttendee](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-serviceappointmentattendee.md)**  


    Represents a Lead, Contact, or Person Account who is associated with the Service Appointment of type Group. This object is available in API version 60.0 and later.

-   **[ServiceResource](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-serviceresource.md)**  


    Represents a technician or an asset. This object is available in API version 38.0 and later.

-   **[ServiceResourceSkill](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-serviceresourceskill.md)**  


    Represents a skill that a service resource possesses in Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[ServiceTerritory](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-serviceterritory.md)**  


    Represents a geographic or functional region in which work can be performed in Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[ServiceTerritoryMember](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-serviceterritorymember.md)**  


    Represents a service resource who can be assigned to service appointments in a service territory in Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[Shift](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-shift.md)**  


    Represents a shift for service resource scheduling. This object is available in API version 46.0 and later.

-   **[Skill](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-skill.md)**  


    Represents a skill that service resources have. This object is available in API version 24.0 and later.

-   **[SkillRequirement](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-skillrequirement.md)**  


    Represents a skill that is required to complete a particular task in Salesforce Scheduler. Skill requirements can be added to work types Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[TimeSlot](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-timeslot.md)**  


    Represents a period of time on a specified day of the week during which work can be performed in Salesforce Scheduler. Operating hours consist of one or more time slots. This object is available in API version 38.0 and later.

-   **[Waitlist](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-waitlist.md)**  


    Represents a queue to which drop in customers who visit the branch without an already scheduled appointment are added. This object is available in API version 58.0 and later.

-   **[WaitlistParticipant](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-waitlistparticipant.md)**  


    Represents a customer who is added to a waitlist. This object is available in API version 58.0 and later.

-   **[WorkType](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-worktype.md)**  


    Represents a type of work to be performed in Salesforce Scheduler. This object is available in API version 38.0 and later.

-   **[WorkTypeGroup](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-worktypegroup.md)**  


    Represents a grouping of work types used to categorize types of appointments available in Salesforce Scheduler. This object is available in API version 45.0 and later.

-   **[WorkTypeGroupDataTranslation](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-worktypegroupdatatranslation.md)**  


    Represents the translated values of the data stored within a [WorkTypeGroup](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/objects/sforce-api-objects-worktypegroup.md) record’s fields. This object is available in API version 54.0 and later.

-   **[Additional Salesforce Scheduler Objects](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/salesforce-scheduler-object-reference-parent.md)**  


    Additional Salesforce Scheduler objects, including appointment assignment, scheduling policies, and related junction objects that are documented in the Salesforce Object Reference.



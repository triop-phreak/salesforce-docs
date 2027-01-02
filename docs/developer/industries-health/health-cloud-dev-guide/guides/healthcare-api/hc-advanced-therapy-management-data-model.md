---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9eae25f6b00d4c52a2d49662bdf913dc005d61f6aa5acbdb861ed92c6b726d0
title: Advanced Therapy Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-advanced-therapy-management-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-advanced-therapy-management-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23122fc09532f8abb50ab6e7b66f63f0abe264e07f46c13d8c15b80a2895394d
products:
  - Life Sciences
---

# Advanced Therapy Management

Advanced Therapy Management helps streamline complex procedures that involve multiple appointments across different locations. Use Advanced Therapy Management’s Multi-Step Scheduling solution for easy scheduling of appointments for program participants. Configure procedure steps based on lead times and set up affiliated service territories to establish where work types are sequentially performed.

Advanced Therapy Management’s Multi-Step Scheduling is powered by Salesforce Scheduler to search for available slots at affiliated service territories. With the combined help of new Advanced Therapy Management objects and existing Scheduler objects, Multi-Step Scheduling provides a centralized platform that helps users book, reschedule, and cancel slots for various procedure steps.

Advanced Therapy Management helps pharmaceutical companies conduct complex therapies like cell and gene therapy with ease. Treatment center coordinators can schedule appointments for procedure steps like apheresis, manufacturing, and infusion at one go. Service territory relationships streamline search results by defining relationships between affiliated sites where consecutive therapy steps are performed. Salesforce Scheduler’s existing objects support effective slot management by helping users configure service resources, assets, and their availabilities at designated locations.

Advanced Therapy Management objects are available to users with the Multi-Step Scheduling permission set and permission set license. Admins must also purchase the Asset Scheduler Add-On license for each asset assigned to a service territory.

![The data model diagram for Advanced Therapy Management with Health Cloud objects and Salesforce Scheduler objects.](https://developer.salesforce.com/media/shared/health-cloud-advanced-therapy-management-data-model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/advanced-therapy-management.html).

To learn more about the standard objects used in this data model, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

- **[AdvTherapyFieldOptOverride](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-advtherapyfieldoptoverride.md)**


    Represents a list of fields with changed optionality, based on certain parameters. This object is available in API version 59.0 and later.

- **[CarePgmEnrolleeWorkOrder](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carepgmenrolleeworkorder.md)**


    Represents information about the work order that's executed for the care program enrollee. This object is available in API version 58.0 and later.

- **[CarePgmEnrolleeWkOrdStep](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carepgmenrolleewkordstep.md)**


    Represents information about the step in a work order that's executed for the care program enrollee. This object is available in API version 58.0 and later.

- **[CareProgramEnrollee for Advanced Therapy Management](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-atm-objects-careprogramenrollee.md)**


    Represents a participant enrolled in a care program.

- **[CustodyChainEntry](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-custodychainentry.md)**


    Represents information about an entry or event in the chain of custody. This object is available in API version 59.0 and later.

- **[CustodyItem](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-custodyitem.md)**


    Represents information about an item in the custody chain. This object is available in API version 59.0 and later.

- **[CustodyVerfcTypeOverride](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-custodyverfctypeoverride.md)**


    Represents information about the verification of an entry in the chain of custody. This object is available in API version 59.0 and later.

- **[ServiceAppointmentGroup](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-serviceappointmentgroup.md)**


    Stores information about a group of related service appointments. This object is available in API version 56.0 and later.

- **[ServiceTerritoryRelationship](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-serviceterritoryrelationship.md)**


    Represents the relationship between service territories based on work types performed. This object is available in API version 56.0 and later.

- **[Team](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-team.md)**


    Represents the team of members associated with an organization. This object is available in API version 58.0 and later.

- **[TeamMember](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-teammember.md)**


    Represents the member associated with a team. This object is available in API version 58.0 and later.

- **[WorkProcedure](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/shared_objects/sforce-api-objects-workprocedure.md)**


    Represents information about a procedure or process that's part of a program, such as a care program in Health Cloud or Life Sciences Cloud.

- **[WorkProcedureStep](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/shared_objects/sforce-api-objects-workprocedurestep.md)**


    Represents information about the work type that's a part of a work procedure.

- **[WorkTypeExtension](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/shared_objects/sforce-api-objects-worktypeextension.md)**


    Represents additional information about a work type.

- **[WorkTypeStep](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/shared_objects/sforce-api-objects-worktypestep.md)**


    Represents each step within a work type.

- **[WorkTypeStepLdTimeOvride](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-worktypestepldtimeovride.md)**


    Represents the lead time that's used to override the default lead time required for the work procedure, work type, or work type step that's performed at a service territory in a country. This object is available in API version 59.0 and later.

- **[WorkTypeSvcTerrSchdPrio](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-worktypesvcterrschdprio.md)**


    Represents the priority of the combination of the service territory, work type, and work procedure while fetching appointment slots. This object is available in API version 59.0 and later.

**See Also**

- [_Salesforce Scheduler Developer Guide_: Salesforce Scheduler Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/salesforce_scheduler_objects_overview.htm)

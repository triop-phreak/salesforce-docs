---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47ae4fa4041425dec5ed3d151034824f96f7266e080642a23c782763759f9c6b
title: Program Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/standard-objects/npc-pm-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e2b844d9ca796aa99cc0965ba6f5f66af7a868ff5e6a9d6da1729b2d90c44a6
products:
  - Nonprofit
---

# Program Management Standard Objects

Program Management data model provides objects and fields to manage programs and benefits for your nonprofit organization.

| Required Editions                                        |
| -------------------------------------------------------- |
| Available in: Lightning Experience                       |
| Available in: **Enterprise** and **Unlimited** Editions. |

- **[Benefit](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-objects-benefit-standard-fields.md)**

  Represents information about benefits associated with a program. This object is available with Program Management in API version 57.0 and later.

- **[BenefitAssignment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-objects-benefitassignment-standard-fields.md)**

  Represents the enrollment information of an individual to a benefit. This object is available with Program Management in API version 57.0 and later.

- **[BenefitDisbursement](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-objects-benefitdisbursement-standard-fields.md)**

  Represents the allocation of an enrollee's benefit that can be made as monetary or non-monetary with different frequencies. This object is available with Program Management in API version 57.0 and later.

- **[BenefitSchedule](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-benefitschedule.md)**

  Represents information about the plan for delivering the benefit. This object is available in API version 57.0 and later.

- **[BenefitScheduleAssignment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-api-objects-benefitscheduleassignment.md)**

  Represents the junction between Benefit Schedule and Benefit Assignment objects. This object is available in API version 59.0 and later.

- **[BenefitSession](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-benefitsession.md)**

  Represents information about an instance of a planned benefit delivery This object is available in API version 57.0 and later.

- **[BenefitType](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-objects-benefittype-standard-fields.md)**

  Represents the type of benefit being delivered. Use benefit types in conjunction with units of measure to report on how many or how much of a type of benefit your organization delivers across programs. This object is available with Program Management in API version 57.0 and later.

- **[CaseProgram](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-caseprogram.md)**

  Represents the junction between Case and Program objects. This object is available in API version 57.0 and later.

- **[Program](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-program.md)**

  Represents information about the enrollment and disbursement of benefits in a program. This object is available in API version 57.0 and later.

- **[ProgramCohort](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-objects-programcohort.md)**

  Represents information about the participants of a program cohort. This object is available in API version 61.0 and later.

- **[ProgramCohortMember](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-pm-objects-programcohortmember.md)**

  Represents program enrollees that are part of a given cohort. This object is available in API version 61.0 and later.

- **[ProgramEnrollment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-programenrollment.md)**

  Represents details of enrollment for benefits in a program. This object is available in API version 57.0 and later.

- **[RecurrenceSchedule](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-recurrenceschedule.md)**

  Represents the recurrence schedule for a benefit schedule. This object is available with Program Management in API version 57.0 and later.

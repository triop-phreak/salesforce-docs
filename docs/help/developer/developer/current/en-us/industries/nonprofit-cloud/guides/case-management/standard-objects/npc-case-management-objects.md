---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb51a23e849c3398e99767690985fc8b4870f84ea350fcf8c91b9399539871d7
title: Case Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/npc-case-management-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-case-management-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f0de3f5eff7541276c6fc30549451f54f3f541279e21e16c450f23f76e23ef5
products:
  - Nonprofit
---

# Case Management Standard Objects

Case Management data model provides objects and fields to manage cases and care plans for your nonprofit organization.

| Required Editions                                        |
| -------------------------------------------------------- |
| Available in: Lightning Experience                       |
| Available in: **Enterprise** and **Unlimited** Editions. |

- **[CarePlan](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-careplan.md)**

  Represents an instantiation of a care plan template for a particular individual in order to reach specific goals. This object is available in API version 55.0 and later.

- **[CarePlanTemplate](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-careplantemplate.md)**

  Represents the template for a type of care plan that can be offered for a household scenario. This object is available in API version 55.0 and later.

- **[CarePlanTemplateBenefit](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-careplantemplatebenefit.md)**

  Represents a junction between a care plan template and a benefit. This object stores the benefit details of a care plan. This object is available in API version 55.0 and later.

- **[CarePlanTemplateGoal](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-careplantemplategoal.md)**

  Represents a junction between a care plan template and a goal definition. This object stores the goal details of a care plan template. This object is available in API version 55.0 and later.

- **[CaseParticipant](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-caseparticipant.md)**

  Represents a junction between a case, and an account or a contact. This object stores the details of the participant associated with a case. This participant could be the applicant, co-applicant, a household, or even a business account. This object is available in API version 54.0 and later.

- **[ComplaintCase](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-complaintcase.md)**

  Represents the association between a public complaint and its corresponding case. This object is available in API version 52.0 and later.

- **[ComplaintParticipant](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-complaintparticipant.md)**

  Represents a junction between a public complaint, and an account or a contact. This object stores the details of the participant who registers a complaint with the authorities. This participant could be the applicant, co-applicant, a household, or even a business account. This object is available in API version 54.0 and later.

- **[GoalAssignment](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-goalassignment.md)**

  Represents the assignment of a goal. This object is available in API version 55.0 and later.

- **[GoalDefinition](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-goaldefinition.md)**

  Represents a goal or a business objective that’s used as a reference. When instantiated, GoalDefinition records create GoalAssignment records that serve as goals in care plans.

- **[Interaction](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-psc-api-objects-interaction.md)**

  Represents an interaction (phone call, in-person meeting, or video conference) between two or more people (attendees), typically including at least one representative and one customer or partner.

- **[InteractionAttendee](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-psc-api-objects-interactionattendee.md)**

  Represents an attendee of an interaction.

- **[InteractionRelatedAccount](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-psc-api-objects-interactionrelatedaccount.md)**

  Represents a junction between an interaction and account that's related to that interaction.

- **[InteractionSummary](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-psc-api-objects-interactionsummary.md)**

  Represents the summary of an interaction, including confidentiality information.

- **[InteractionSumDiscussedAccount](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-psc-api-objects-interactionsumdiscussedaccount.md)**

  Represents information about the companies discussed in an interaction.

- **[PublicComplaint](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-publiccomplaint.md)**

  Represents the complaints submitted by public users. This object is available in API version 49.0 and later.

- **[Referral](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-referral.md)**

  Represents the information on client referrals in an organization. This object is available in API version 56.0 and later.

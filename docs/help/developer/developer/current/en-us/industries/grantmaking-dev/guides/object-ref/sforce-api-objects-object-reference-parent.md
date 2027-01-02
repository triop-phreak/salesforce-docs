---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3651d59957da7105140910a158091327b79bb321d595d071428f53ff76fd07e4
title: Grantmaking Object Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-object-reference-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-object-reference-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d1d7f52ff922172bd46ee5350537f06c5e498d8bd9583758420037ba915ce88
products:
  - Nonprofit
---

# Grantmaking Object Reference

The Grantmaking data model provides objects and fields to calculate and manage grants for your organization.

| Required Editions                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                  |
| Available in: **Enterprise**, **Performance**, and **Unlimited** Editions in Nonprofit Cloud for Grantmaking        |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions in Public Sector Solutions |

- **[ApplicationDecision](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-applicationdecision.md)**

  Represents a final decision performed for the specified Application. This object is available in API version 56.0 and later.

- **[ApplicationRenderMethod](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-applicationrendermethod.md)**

  Represents how a part of an application can be rendered. This object is available in Grantmaking API version 61.0 and later.

- **[ApplicationReview](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-applicationreview.md)**

  Represents a review performed against a specified Individual Application. This object is available in API version 56.0 and later.

- **[ApplicationStageDefinition](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-applicationstagedefinition.md)**

  Represents a stage of an application. This object is available in Grantmaking API version 61.0 and later.

- **[ApplicationTimeline](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-applicationtimeline.md)**

  Represents the milestone dates in the application process. This object is available in API version 57.0 and later.

- **[Budget](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-budget.md)**

  Tracks an estimate of future revenue or expenses during a specific time period. This object is available in API version 53.0 and later.

- **[BudgetAllocation](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-budgetallocation.md)**

  Represents a subsection of a Budget that shows where allocated resources are being applied. This object is available in API version 53.0 and later.

- **[BudgetCategory](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-budgetcategory.md)**

  Represents the purpose of the budget line item. This object is available in API version 57.0 and later.

- **[BudgetCategoryValue](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-budgetcategoryvalue.md)**

  Captures budget values for category and time period. This object is available in API version 57.0 and later.

- **[BudgetParticipant](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-budgetparticipant.md)**

  Represents information about a user or group of participants who have access to a budget. This object is available in API version 59.0 and later.

- **[BudgetPeriod](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-budgetperiod.md)**

  Defines a distinct time interval in which the estimate applies. This object is available in API version 57.0 and later.

- **[FundingAward](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingaward.md)**

  Represents an award given to an individual or organization to facilitate a goal related to the funder’s mission. This object is available in API version 57.0 and later.

- **[FundingAwardAmendment](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingawardamendment.md)**

  Represents a modification to the scope or finances of a previously approved award. This object is available in API version 57.0 and later.

- **[FundingAwardParticipant](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-fundingawardparticipant.md)**

  Represents information about a user or group of participants who have access to a funding award. This object is available in API version 59.0 and later.

- **[FundingAwardRequirement](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingawardrequirement.md)**

  Represents a deliverable or milestone for a funding award or funding disbursement. This object is available in API version 57.0 and later.

- **[FundingAwardRqmtSection](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-fundingawardrqmtsection.md)**

  Represents a part of a funding award requirement to be completed or reviewed. This object is available in API version 62.0 and later.

- **[FundingDisbursement](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingdisbursement.md)**

  Represents a payment that has been made or scheduled to be made to a funding recipient. This object is available in API version 57.0 and later.

- **[FundingOpportunity](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-fundingopportunity.md)**

  The pool of money available for distribution for a specific purpose. This object is available in API version 57.0 and later.

- **[FundingOppParticipant](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-fundingoppparticipant.md)**

  Represents information about a user or group of participants who have access to a funding opportunity. This object is available in API version 60.0 and later.

- **[IndicatorAssignment](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-indicatorassignment.md)**

  Represents the assignment of an indicator definition that's used to measure the performance of an outcome or a related activity This object is available in API version 59.0 and later.

- **[IndicatorPerformancePeriod](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-indicatorperformanceperiod.md)**

  Represents information about a specified time period including the frequency at which indicator results should be calculated and the baseline value of the indicator. This object is available in API version 59.0 and later.

- **[IndividualApplication](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-individualapplication.md)**

  Represents an application form submitted by an individual or organization. This object is available in API version 50.0 and later.

- **[IndividualApplicationTask](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-individualapplicationtask.md)**

  Represents a task related to an application. This object is available in Grantmaking API version 61.0 and later.

- **[IndvApplicationTaskParticipant](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-indvapplicationtaskparticipant.md)**

  Represents information about a user or group of participants who have read or write access to an individual application task. This object is available in API version 61.0 and later.

- **[IndividualApplnParticipant](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-individualapplnparticipant.md)**

  Represents information about a user or group of participants who have access to a individual application. This object is available in API version 59.0 and later.

- **[OutcomeActivity](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-outcomeactivity.md)**

  Represents a junction between an outcome and the object that's related to the activity undertaken by an organization to achieve that outcome. This object is available in API version 59.0 and later.

- **[PreliminaryApplicationRef](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-preliminaryapplicationref.md)**

  Represents the saved applications and pre-screening forms. This object is available in API version 49.0 and later.

- **[Program](https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/npc-grantmaking-program.md)**

  Represents information about the enrollment and disbursement of benefits in a program. This object is available in API version 57.0 and later.

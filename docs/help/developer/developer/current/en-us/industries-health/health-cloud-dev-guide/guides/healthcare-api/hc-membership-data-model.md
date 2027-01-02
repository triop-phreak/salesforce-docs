---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6252e8ea29beca9567a035d44f6fe882e428259cce8a6936cce4ec346cfcbf69
title: Health Insurance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-membership-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-membership-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f33e0f7b646eaaa72d7ae2420fc814cf12f3b6481dddf067b01d833ae2a9dd4b
products:
  - Health
---

# Health Insurance

The health insurance data model provides objects for managing the ways care is paid for. It represents information about participants such as employment, insurance coverage, and dependents. You can manage details of the benefits provided by plans to members and treatment preauthorization requests made by members or providers.

Ensure that the Health Cloud managed package is installed in your org as the package contains fields on standard objects used by the health insurance data model.

The health insurance data model includes standard objects and record types. You need the Health Cloud Platform permission set license to create, edit, and delete records in the data model.

![Health insurance data model entity-relationship diagram](https://developer.salesforce.com/media/health-cloud-dev-guide/health_insurance_claims_datamodel.png)

-   **[CarePreauth](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carepreauth.md)**  


    Represents the details of preauthorizations for care under a member’s plan.

-   **[CarePreauthItem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carepreauthitem.md)**  


    Represents the details of items included in a preauthorization for care under a member’s plan.

-   **[CoverageBenefit for Health Insurance](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-hi-objects-coveragebenefit.md)**  


    Represents the benefits provided to a covered member by a purchaser’s plan.

-   **[CoverageBenefitItem for Health Insurance](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-hi-objects-coveragebenefititem.md)**  


    Represents a service covered by the insurance plan.

-   **[Member](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-member.md)**  


    A member is a person who is the primary subscriber, a dependent, or anyone else who is covered under the insurance plan.

-   **[MemberPlan](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-memberplan.md)**  


    Represents details about the insurance coverage for a member or subscriber.

-   **[Payer](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-payer.md)**  


    A payer is a health insurance company that helps cover the cost of member care. payer is represented by records on the Account object.

-   **[PlanBenefit](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-planbenefit.md)**  


    Represents the standard benefits available under a plan that the purchaser offers to their members.

-   **[PlanBenefitItem](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-planbenefititem.md)**  


    Represents the details of a benefit available under a purchaser’s plan that is offered to their members.

-   **[Purchaser](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-purchaser.md)**  


    A purchaser is the organization (an employer) that is providing medical insurance plans for their members (employees).

-   **[Purchaser Group](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-purchaser-group.md)**  


    A purchaser group is a subset of the purchaser. For example, your company may have individual employee groups in different regions of the country. Each purchaser group can have separate options for insurance plans.

-   **[Purchaser Group Member Association](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-purchaser-group-member-association.md)**  


    An association that records the members who belong to a purchaser group. This association is represented by records on the AccountContactRelation object.

-   **[PurchaserPlan](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-purchaserplan.md)**  


    Represents the payer plan that a purchaser makes available to its members and members’ dependents.

-   **[PurchaserPlanAssn](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-purchaserplanassn.md)**  


    Represents a junction object that associates the purchaser to the plans they offer to members.

-   **[Purchaser Payer Association](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-purchaser-payer-association.md)**  


    An association that records the purchasers who purchase plans from payers. This association is represented by records on the AccountAccountRelation object.



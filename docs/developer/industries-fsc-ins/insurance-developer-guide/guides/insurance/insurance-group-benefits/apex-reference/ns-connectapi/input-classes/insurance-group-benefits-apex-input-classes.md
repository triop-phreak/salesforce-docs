---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5b91b9a2f4282e4d18400788c5061aaff1b2fb105f5afde51868c73abcc3417
title: ConnectApi Input Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/insurance-group-benefits-apex-input-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-group-benefits-apex-input-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55effb7bc183d590eac8e6e638f145c00862c2a4c17401745d901673f508b786
products:
  - Insurance
---

# ConnectApi Input Classes

Some `ConnectApi` methods take arguments that are instances of `ConnectApi` input classes.

Input classes are concrete unless marked abstract in this documentation. Concrete input classes have public constructors that have no parameters.

Some methods have parameters that are typed with an abstract class. You must pass in an instance of a concrete child class for these parameters.

Most input class properties can be set. Read-only properties are noted in this documentation.

Insurance Group Benefits includes these Apex input classes.

-   **[ConnectApi.AttributeInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-attribute.md)**  


    Input representation for Group Census Member Plan attribute.

-   **[ConnectApi.InsuranceAccountsAndUsersCreationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-accounts-and-users-creation.md)**  


    Input representation for creating person accounts and portal users from group census members.

-   **[ConnectApi.PortalUserCreationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-portal-user-creation.md)**  


    Input representation containing the details for creating a portal user.

-   **[ConnectApi.InsuranceContactsAndUsersCreationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-contacts-and-users-creation.md)**  


    Input representation to create contacts and portal users.

-   **[ConnectApi.InsuranceMemberRatingInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-member-rating.md)**  


    Input representation for the individual member rating API.

-   **[ConnectApi.InsuranceMemberRatingDetailsInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-member-rating-details.md)**  


    Input representation for the details of an individual member to be rated.

-   **[ConnectApi.InsuranceMemberRatingPlansInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-member-rating-plans.md)**  


    Input representation for plan details used in individual rating.

-   **[ConnectApi.InsuranceBulkCensusMgmtInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-bulk-census-mgmt.md)**  


    Input representation for managing employee census data in bulk.

-   **[ConnectApi.InsuranceCensusMgmtInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-census-mgmt.md)**  


    Input representation for adding or updating census members.

-   **[ConnectApi.GroupCensusMemberInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-group-census-member.md)**  


    Input representation for a group census member.

-   **[ConnectApi.InsuranceUpdateMemberPlansInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-update-member-plans.md)**  


    Input representation for updating the plans for a group census member.

-   **[ConnectApi.InsuranceAddMemberPlansInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-add-member-plans.md)**  


    Input representation for adding plans to a group census member.

-   **[ConnectApi.GroupCensusMemberPlanInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-group-census-member-plan.md)**  


    Input representation for a single plan that's associated with a group census member.

-   **[ConnectApi.InsuranceDeleteMemberPlansInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-delete-member-plans.md)**  


    Input representation for deleting a member's plans.

-   **[ConnectApi.InsurancePlansEligibilityPatchInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-plans-eligibility-patch.md)**  


    Input representation for checking plan eligibility by updating an existing context.

-   **[ConnectApi.InsurancePlansEligibilityPostInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-plans-eligibility-post.md)**  


    Input representation for checking plan eligibility by creating a new context.

-   **[ConnectApi.InsuranceGroupPlanInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-plan.md)**  


    Input representation for a contract group plan.

-   **[ConnectApi.InsuranceGroupRatingInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-rating.md)**  


    Input representation for rating a group benefits quote.

-   **[ConnectApi.InsuranceIndividualEnrollmentInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-individual-enrollment.md)**  


    Input representation for enrolling an individual member.

-   **[ConnectApi.InsuranceIndividualMtaInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-individual-mta.md)**  


    Input representation for applying a mid-term adjustment to a group census member's insurance policies.

-   **[ConnectApi.InsuranceContractCreationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-creation.md)**  


    Input representation for creating contract.

-   **[ConnectApi.ContractItem](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-contract-ite.md)**  


    Addition fields to be added to the contract items.

-   **[ConnectApi.InsuranceApexStringRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-apex-string-representatio.md)**  


    Input representation for the Apex enabled string.

-   **[ConnectApi.InsuranceCreateQuoteFromContractInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-create-quote-from-contract.md)**  


    Input representation for creating a quote from an existing insurance contract.

-   **[ConnectApi.InsuranceIssueContractInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-issue-contract.md)**  


    Input representation of the quote ID, optional contract dates and term, transaction detail level, and additional fields used to issue a group benefits contract from a quote.

-   **[ConnectApi.InsuranceContractEndorseInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-endorse.md)**  


    Input representation of the quote ID, endorsement effective date, optional date-copy behavior, and additional fields used to create an endorsed contract version from a quote.

-   **[ConnectApi.InsuranceContractRenewalInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-renewal.md)**  


    Input representation of the quote ID, renewal date, optional contract end date and term, and additional fields used to create a renewed-term contract from a quote.

-   **[ConnectApi.InsuranceGenerateCensusInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-generate-census.md)**  


    Input representation of the census name and type, optional policy date, filters, and generation options used to create a group census from the policies on a contract.

-   **[ConnectApi.InsuranceRefreshCensusInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-refresh-census.md)**  


    Input representation of the group census ID, date range, optional filters, and update options used to refresh a group census from policy enrollments and endorsements on a contract.

-   **[ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-generate-refresh-census-members.md)**  


    Input representation of the census details, member identifiers, optional policy date, and additional fields used to generate or update group census members from policy information on a contract.

-   **[ConnectApi.InsuranceGenerateRefreshCensusMembersAdditionalFieldsRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-generate-refresh-census-members-additional-fi.md)**  


    Input representation of the additional field values to apply to group census members during a generate or refresh census members operation.

-   **[ConnectApi.InsuranceUpsertMemberRep](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-upsert-member.md)**  


    Input representation of a group census member and the additional field values to apply during an upsert operation.

-   **[ConnectApi.InsuranceCensusFilterInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-census-filter.md)**  


    Input representation of the filter criteria that select which policy records to include when generating a group census from a contract.

-   **[ConnectApi.InsuranceContractItem](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-item.md)**  


    Input representation of an entity, product path, and field values used to extend a contract when you issue it from a quote.

-   **[ConnectApi.InsuranceQuoteItem](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-quote-item.md)**  


    Input representation for an insurance quote item that identifies an entity, product path, and additional field overrides.

-   **[ConnectApi.InsGBQuoteConfigOptions](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-g-b-quote-config-options.md)**  


    Input representation for configuration options when creating an insurance group benefits quote.

-   **[ConnectApi.MembersWithPlansInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-members-with-plans.md)**  


    Input representation for adding or updating a family of group census members and their insurance plans.

-   **[ConnectApi.MemberWithPlansInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-member-with-plans.md)**  


    Input representation for the details of a group census member and the insurance plans to add, update, or remove for that member.

-   **[ConnectApi.MemberPlanInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-member-plan.md)**  


    Input representation for an insurance plan that's assigned to a group census member.

-   **[ConnectApi.GroupbenefitsAttributeInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-groupbenefits-attribute.md)**  


    Input representation for an attribute value that overrides the value derived from the product on a group census member plan.

-   **[ConnectApi.GroupCensusDeepCloneInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-group-census-deep-clone.md)**  


    Input representation of the details to clone a group census hierarchy, including optional filters, reference mappings, field overrides, and a custom context definition.

-   **[ConnectApi.GroupCensusFieldMappingInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-group-census-field-mapping.md)**  


    Input representation of the filters and reference mapping rules used to remap fields on an existing group census in place, without creating new records.

-   **[ConnectApi.InsuranceGroupEndorsementInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-endorsement.md)**  


    Input representation of the optional flow and repricing settings that are used to apply mid-term contract adjustments to member policies in a group census.

-   **[ConnectApi.InsuranceGroupRenewalInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-renewal.md)**  


    Input representation of the optional flow and repricing settings used to renew member policies for a group census.

-   **[ConnectApi.GroupCensusFiltersInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-group-census-filters.md)**  


    Input representation of the per-entity filters that scope which group census member plan records are processed.

-   **[ConnectApi.GroupCensusReferenceMappingsInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-group-census-reference-mappings.md)**  


    Input representation of the per-entity reference values stamped on group census member plan records.

-   **[ConnectApi.MemberPlanFilterInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-member-plan-filter.md)**  


    Input representation of the filter that identifies which group census member plan records to process.

-   **[ConnectApi.MemberPlanReferenceMappingInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-member-plan-reference-mapping.md)**  


    Input representation of the reference mapping applied to group census member plan records, such as mapping a quote line item to a contract group plan or the reverse.



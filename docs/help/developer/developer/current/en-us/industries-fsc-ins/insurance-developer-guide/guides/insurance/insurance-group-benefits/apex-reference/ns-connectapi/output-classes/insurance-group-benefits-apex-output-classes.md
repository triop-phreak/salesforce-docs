---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f38761bfb6635889bb5f7581c3e2d18d63c75cdfcc6bef5eefc1b88652875d7
title: ConnectApi Output Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/insurance-group-benefits-apex-output-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-group-benefits-apex-output-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e80801853371211cdfc094f16e2461675bf133f645666c77ad37591fedc3cefe
products:
  - Insurance
---

# ConnectApi Output Classes

Most `ConnectApi` methods return instances of `ConnectApi` output classes.

All properties are read-only, except for instances of output classes created within test code.

All output classes are concrete unless marked abstract in this documentation.

All concrete output classes have no-argument constructors that you can invoke only from test code. See [Testing ConnectApi Code](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectAPI_TestingApex.htm).

Insurance Group Benefits includes these Apex output classes.

-   **[ConnectApi.InsuranceAccountsAndUsersCreationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-accounts-and-users-creation.md)**  


    Output representation for the person account and user creation process.

-   **[ConnectApi.InsuranceErrorRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-error.md)**  


    Output representation for an error that occurred during an insurance process.

-   **[ConnectApi.InsuranceMemberAccountAndUserDetailsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-member-account-and-user-details.md)**  


    Output representation that maps a source group census member to the IDs of the newly created person account and portal user.

-   **[ConnectApi.InsuranceContactsAndUsersCreationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-contacts-and-users-creation.md)**  


    Output representation of the contact and user creation process.

-   **[ConnectApi.InsuranceMemberContactAndUserDetailsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-member-contact-and-user-details.md)**  


    Output representation of the created contact and portal user details for a group census member.

-   **[ConnectApi.InsuranceMemberRatingRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-member-rating.md)**  


    Output representation of the rating results for individual members.

-   **[ConnectApi.InsuranceMemberRatingDetailsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-member-rating-details.md)**  


    Output representation of rating details for an individual member.

-   **[ConnectApi.InsurancePlanRatingRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-plan-rating.md)**  


    Output representation of pricing results for an individual plan.

-   **[ConnectApi.InsuranceCoverageRatingRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-coverage-rating.md)**  


    Output representation of pricing results for an individual coverage.

-   **[ConnectApi.InsuranceContributionRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-contribution.md)**  


    Output representation of contribution information in individual rating.

-   **[ConnectApi.InsuranceObjectMapRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-object-map.md)**  


    Output representation for attributes and other mapped data.

-   **[ConnectApi.InsuranceBulkCensusMgmtOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-bulk-census-mgmt.md)**  


    Output representation for the bulk employee census management process.

-   **[ConnectApi.InsuranceCensusMgmtOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-census-mgmt.md)**  


    Output representation for the insurance census management process.

-   **[ConnectApi.InsuranceCensusSummarySyncOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-census-summary-sync.md)**  


    Output representation for the insurance employee census summary synchronization process.

-   **[ConnectApi.InsuranceGroupCensusOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-census.md)**  


    Output representation of a group census summary.

-   **[ConnectApi.InsuranceGrpCensusGrpClassSummaryOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-grp-census-grp-class-summary-output.md)**  


    Output representation of census summary data aggregated by group class.

-   **[ConnectApi.InsuranceUpdateMemberPlansOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-update-member-plans.md)**  


    Output representation for the member plan update process.

-   **[ConnectApi.InsuranceAddMemberPlansOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-add-member-plans.md)**  


    Output representation for adding plans to a member.

-   **[ConnectApi.InsuranceDeleteMemberPlansOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-delete-member-plans.md)**  


    Output representation for the member plan deletion process.

-   **[ConnectApi.InsuranceGetMembersPlans](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-get-members-plans.md)**  


    Output representation for a member's eligible plans.

-   **[ConnectApi.InsuranceMembersPlansDetailsListRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-members-plans-details-list.md)**  


    A wrapper for a list of members and their eligible plans.

-   **[ConnectApi.InsuranceGetMemberPlansOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-get-member-plans.md)**  


    Output representation of eligible plans for a single member.

-   **[ConnectApi.InsurancePlanListOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-plan-list.md)**  


    A wrapper for a list of insurance plans.

-   **[ConnectApi.InsurancePlanOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-plan.md)**  


    Output representation of an insurance plan.

-   **[ConnectApi.InsurancePlansEligibilityOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-plans-eligibility.md)**  


    Output representation for the employee plan eligibility check.

-   **[ConnectApi.EligiblePlanDetailsOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-eligible-plan-details.md)**  


    Output representation containing the details of eligible plans.

-   **[ConnectApi.InsuranceGroupPlanOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-plan.md)**  


    Output representation of an insurance group plan.

-   **[ConnectApi.InsuranceGroupPlanUiTreatmentOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-plan-ui-treatment.md)**  


    Output representation of a UI treatment returned by the configurator for a plan or coverage.

-   **[ConnectApi.InsuranceMessageOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-message-output.md)**  


    Output representation of insurance message.

-   **[ConnectApi.InsuranceGroupRatingOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-rating.md)**  


    Output representation for the group benefits rating process.

-   **[ConnectApi.InsuranceIndividualEnrollmentOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-individual-enrollment.md)**  


    Output representation for the individual enrollment process.

-   **[ConnectApi.InsuranceIndividualMtaOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-individual-mta-output.md)**  


    Output representation that's returned after a mid-term adjustment is applied to a group census member's insurance policies.

-   **[ConnectApi.FamilyPolicyInfoOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-family-policy-info.md)**  


    Output representation of the policy information for an enrollment or mid-term adjustment.

-   **[ConnectApi.InsuranceCreateQuoteFromContractOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-create-quote-from-contract-output.md)**  


    Output representation returned when creating a quote from an existing insurance contract.

-   **[ConnectApi.MembersWithPlansRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-members-with-plans.md)**  


    Output representation that's returned when you add or update a family of group census members and their insurance plans.

-   **[ConnectApi.MemberWithPlansRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-member-with-plans.md)**  


    Output representation for an individual group census member and the insurance plans that are added or updated for that member.

-   **[ConnectApi.GroupCensusDeepCloneRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-group-census-deep-clone.md)**  


    Output representation that's returned after a group census deep-clone request is processed. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

-   **[ConnectApi.GroupCensusFieldMappingRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-group-census-field-mapping.md)**  


    Output representation that's returned after a group census field-mapping request is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

-   **[ConnectApi.InsuranceGroupEndorsementRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-endorsement.md)**  


    Output representation that's returned after a request to apply mid-term contract adjustments to member policies is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

-   **[ConnectApi.InsuranceGroupRenewalRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-renewal.md)**  


    Output representation that's returned after a request to renew member policies is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

-   **[ConnectApi.InsuranceIssueContractRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-issue-contract.md)**  


    Output representation that's returned when a group benefits contract is issued synchronously from a quote.

-   **[ConnectApi.InsuranceContractEndorseRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-contract-endorse.md)**  


    Output representation that's returned when an endorsed contract version is created from a quote.

-   **[ConnectApi.InsuranceContractRenewalRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-contract-renewal.md)**  


    Output representation that's returned when a renewed-term contract is created from a quote.

-   **[ConnectApi.InsuranceGenerateCensusRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-generate-census.md)**  


    Output representation that's returned when you start generating a group census from the policies on a group benefits contract.

-   **[ConnectApi.InsuranceRefreshCensusRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-refresh-census.md)**  


    Output representation that's returned when you start updating a group census from policy enrollments and endorsements on a group benefits contract.

-   **[ConnectApi.InsuranceGenerateRefreshCensusMembersRep](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-generate-refresh-census-members.md)**  


    Output representation that's returned when you generate or update group census members from policy information on a group benefits contract.



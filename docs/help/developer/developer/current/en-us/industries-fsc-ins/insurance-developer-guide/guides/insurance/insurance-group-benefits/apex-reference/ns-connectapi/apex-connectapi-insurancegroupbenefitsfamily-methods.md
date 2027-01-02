---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbbb18d0b4139c32be9cf10e894ed5f4dc27308904490a2184fafa44e2e1c93b
title: InsuranceGroupBenefitsFamily Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/apex-connectapi-insurancegroupbenefitsfamily-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8019acd4bd0700afe3ae35164ef6fcfe1fdc2931862a76af75c27ad36605c07
products:
  - Insurance
---

# InsuranceGroupBenefitsFamily Methods

These methods are for `InsuranceGroupBenefitsFamily`. All methods are static.

-   **[addMembersWithPlans(membersWithPlansInputRepresentation, censusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-addmemberswithplans.md)**  


    Add a family of group census members and their insurance plans to a group census in a single request.

-   **[updateMembersWithPlans(membersWithPlansInputRepresentation, censusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-updatememberswithplans.md)**  


    Update a family of group census members and their insurance plans in a group census in a single request.

-   **[deepCloneGroupCensus(groupCensusDeepCloneInputRepresentation, censusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-deepclonegroupcensus.md)**  


    Clone a group census and its hierarchy, including members, member plans, and plan attributes. Use this method to copy quoting-phase census data into an enrollment-type census, apply field-level overrides, and optionally filter or remap member plan references.

-   **[mapCensusFields(censusId, groupCensusFieldMappingInputRepresentation)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-mapcensusfields.md)**  


    Map fields on an existing group census to the corresponding quote or contract records without creating new records. Use this method to remap references from quote records to contract records, or from contract records back to quote records, for example after a quote is converted to a contract.

-   **[postInsuranceGroupEndorsement(censusId, insuranceGroupEndorsementInputRepresentation)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegroupendorsement.md)**  


    Apply mid-term contract adjustments to the eligible member policies in a group census. Use this method after an endorsed contract version is created so that member policies reflect the contract changes.

-   **[postInsuranceGroupRenewal(censusId, insuranceGroupRenewalInputRepresentation)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegrouprenewal.md)**  


    Renew insurance policies of group census members for a contract renewal. Use this method to create insurance policies under the renewed contract for each primary census member, link the new policies to their previous policies, and record renewal transactions.

-   **[postInsuranceAddMembers(censusMgmtInputParam, groupCensusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceaddmembers.md)**  


    Add new group census members.

-   **[postInsuranceAddMemberPlans(insuranceAddMemberPlansInputRepresentation, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceaddmemberplans.md)**  


    Add plans for a group census member.

-   **[postInsuranceBulkAddMembers(bulkCensusMgmtInputParam, groupCensusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancebulkaddmembers.md)**  


    Add or update group census member data in bulk.

-   **[postInsuranceCheckPlansEligibility(plansEligibilityInputParam, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insgroupbenefits-postcheckplanseligibility.md)**  


    Check the eligibility of a group census member for a given set of plans and create a new eligibility context.

-   **[patchInsuranceCheckPlansEligibility(plansEligibilityInputParamWithContextId, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insgroupbenefits-patchcheckplanseligibility.md)**  


    Check the eligibility of a group census member for a set of added and deleted plans within an existing context.

-   **[postInsuranceCreateAccounts(createAccountsInputParam, createPortalUsers)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreateaccounts.md)**  


    Create person accounts and portal users for group census members.

-   **[postInsuranceCreateContacts(createContactsInputParam, createPortalUsers)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatecontacts.md)**  


    Create contacts and portal users for group census members.

-   **[postInsuranceCreateQuoteFromContract(createQuoteFromContractInputParam, contractId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatequotefromcont.md)**  


    Create a quote from an existing insurance contract, including the quote structure and line items.

-   **[postInsuranceCreateCensus(createCensusInputParam, contractId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatecensus.md)**  


    Generate a group census from the policies on an existing group benefits contract.

-   **[patchInsuranceUpdateCensus(updateCensusInputParam, contractId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatecensus.md)**  


    Update a group census from policy enrollments and endorsements on an existing group benefits contract.

-   **[postInsuranceGenerateRefreshCensusMembers(generateRefreshCensusMembersInputParam, contractId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegeneraterefreshcens.md)**  


    Generate or update group census members from policy information on an existing group benefits contract.

-   **[postInsuranceIssueContract(issueContractInputParam)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceissuecontract.md)**  


    Issue a group benefits contract from a quote synchronously to activate coverage.

-   **[postInsuranceContractEndorse(contractEndorseInputParam)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecontractendorse.md)**  


    Create an endorsed contract version from a quote for a mid-term adjustment.

-   **[postInsuranceContractRenewal(contractRenewalInputParam)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecontractrenewal.md)**  


    Create a renewed-term group benefits contract from a quote.

-   **[deleteInsuranceDeleteAllMembers(groupCensusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-deleteinsurancedeleteallmembers.md)**  


    Delete all census members for the specified group census ID.

-   **[postInsuranceDeleteMemberPlans(insuranceDeleteMemberPlansInputRepresentation, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancedeletememberplans.md)**  


    Delete the specified plans for a group census member.

-   **[postInsuranceGroupRating(gbGroupRatingInputParam, quoteId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegrouprating.md)**  


    Rate a group benefits quote to calculate premiums for all quote line items.

-   **[postInsuranceIndividualEnrollment(insuranceIndividualEnrollmentInputParam, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insgroupbenefits-postindividualenrollment.md)**  


    Enroll a group census member in one or more insurance plans, creating the necessary policy records.

-   **[putInsuranceIndividualMta(insuranceIndividualMtaInputParam, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-putinsuranceindividualmta.md)**  


    Apply a mid-term adjustment to the insurance policies of a group census member.

-   **[getInsuranceMemberEligiblePlans(memberId, shouldIncludeDependents)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-getinsurancemembereligibleplans.md)**  


    Get the enrollment plans for which a group census member and their dependents are eligible.

-   **[postInsuranceMembersRating(insuranceMemberRatingInputParam, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancemembersrating.md)**  


    Calculate pricing for individual members of a group census, with the support for plan and individual coverages within the plan.

-   **[postInsuranceSyncCensusSummary(groupCensusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancesynccensussummary.md)**  


    Synchronize and recalculate the summary data for a group census.

-   **[patchInsuranceUpdateMembers(censusMgmtInputParam, groupCensusId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatemembers.md)**  


    Update group census members.

-   **[patchInsuranceUpdateMemberPlans(insuranceUpdateMemberPlansInput, memberId)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatememberplans.md)**  


    Update the plans that are associated with a group census member.



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 993fe85e70537a7dda09eb34b6fc74b8bf7fa7bf4be58ca185ccb362829678ab
title: Flow for Insurance Group Benefits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/metadata-types/insurance-group-benefits-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-group-benefits-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf36784f6422f505c050e01f7713e359d4cf31a8056ccb366e01e31b7854cb91
products:
  - Insurance
---

# Flow for Insurance Group Benefits

Represents the metadata associated with a flow. Use Flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Insurance Group Benefits exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required.

    The action type. Additional valid values only for Insurance Group Benefits include:

    -   `applyContractAdjToMemberPolicy`—Apply a contract adjustment to a group insurance policy for a primary group census member and a contract group plan.
    -   `applyMemberOverrides`—Apply member-specific plan, coverage, or attribute overrides on a group insurance quote.
    -   `createAcctUsrFrGrpCens`—Create person accounts and portal users for group census or group census members.
    -   `createContractFromQuote`—Create a group insurance contract from a quote.
    -   `createCtctUsrFrGrpCens`—Create contacts and portal users for group census or group census members.
    -   `createQuoteFromInsContract`—Create an endorsement or renewal quote from an existing group insurance contract.
    -   `endorseContract`—Create an endorsed contract version from an existing contract based on the quote for mid-term adjustments.
    -   `generateCensus`—Asynchronously generate a group census containing member and plan configuration from the active insurance policies associated with an insurance contract.
    -   `generateInsuranceContractTrxn`—Asynchronously generate insurance contract transactions for the specified contract ID over a given date range.
    -   `generateRefreshCensusMembers`—Generate or update group census members and their plan configuration details based on policy information from an insurance contract.
    -   `getApplicAutoAsgnMbrPlans`—Get a combined collection of group census member plans, including the specified plans and plans that are automatically assigned based on contract settings.
    -   `getCensusPriceComparison`—Get the financial impact of changes to a group census by comparing costs across plans, group classes, members, and coverages.
    -   `getGroupCensusMembers`—Get the group census member records from the content document in the specified asynchronous bulk request item record.
    -   `getGroupCensusMembersAndPlans`—Get the group census member records and associated plans from the content document in the specified asynchronous bulk request item record.
    -   `getMbrsRatingAndContributions`—Get standard and prorated insurance rates for the specified group census members and their selected plan coverages, including contributions.
    -   `issueContract`—Issue a group insurance contract from a quote.
    -   `procMbrPlansForMidTermAdj`—Apply mid-term adjustment changes for group insurance policies to group census member plans.
    -   `processMemberEnrollment`—Process enrolled group census member and their selected plan to create insurance policies and related objects.
    -   `refreshCensus`—Asynchronously update a group census using the insurance contract data.
    -   `renewContract`—Renew a group insurance contract by creating a new contract for the next term from a renewal quote.
    -   `renewGroupCensusMemberPolicies`—Renew group census member policies for contract renewal.
    -   `revertMemberOverrides`—Revert all overrides for a member under a root quote line item and restore the member details to the default configuration of the group class.
    -   `saveGroupCensusMembersData`—Create or update the group census member records for primary members, update the IDs of the dependent members, and create or update groups census member records for the dependent members.
    -   `saveGrpCensusMbrPlansData`—Validate and save group census member plans for the new members, and update the group census member plans for existing members.
    -   `validateGroupCensusMembers`—Validate the specified group census member records and assign default values to the specified fields.
    -   `validateGrpCensusMembersPlans`—Validate the specified group census member plan records and assign default values to the specified fields.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10ac7d2a341e4fbc5b74e9d5174c26d1aa817cc23e35d6937ef52bcd218e47c3
title: Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/insurance-group-benefits-business-apis-requests.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-group-benefits-business-apis-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b63fde5dbdfabd939a10c0fc78fa06c7e9ed58ea097de8c9a12f7fcec021cd9e
products:
  - Insurance
---

# Requests

Learn more about the available requests of insurance group benefits APIs.

-   **[Insurance Person Accounts and Users Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-accounts-and-users-creation-input.md)**  


    Input representation for creating person accounts and portal users from group census members.

-   **[Portal User Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-portal-user-creation-input.md)**  


    Input representation for the details to create a portal user.

-   **[Insurance Member Rating Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-member-rating-input.md)**  


    Input representation for rating the individual members within a group.

-   **[Insurance Member Rating Details Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-member-rating-details-input.md)**  


    Input representation for an individual member to be rated.

-   **[Insurance Member Rating Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-member-rating-plans-input.md)**  


    Input representation for an individual rating plan.

-   **[Insurance Contacts and Users Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contacts-and-users-creation-input.md)**  


    Input representation for creating contacts and portal users from group census members.

-   **[Bulk Group Census Management Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-bulk-census-mgmt-input.md)**  


    Input representation to bulk-process group census data from a CSV file.

-   **[Insurance Group Census Member Management Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-census-mgmt-input.md)**  


    Input representation for the details to add or update group census members.

-   **[Group Census Member Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-member-input.md)**  


    Input representation for the details of the group census member.

-   **[Additional Fields Map Value](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-additional-fields-map-value.md)**  


    Input representation for additional fields map value.

-   **[Insurance Update Member Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-update-member-plans-input.md)**  


    Input representation for updating the plans that are associated with a census member.

-   **[Insurance Add Member Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-add-member-plans-input.md)**  


    Input representation for adding plans to a census member. Use `contractGroupPlanId` to add standard plans defined in the group's contract, with the option to include attributes for granular overrides. Alternatively, use `productCode` and `contractGroupPlanId` to add off-contract coverages. When adding off-contract coverages, you can use the attributes parameter to define specific coverage details. `productCode` and `contractGroupPlanId` are mutually exclusive. You must provide one or the other based on whether the coverage is standard or off-contract.

-   **[Group Census Member Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-member-plan-input.md)**  


    Input representation for a single plan or coverage for a group census member.

-   **[Group Census Deep Clone Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-deep-clone-input.md)**  


    Input representation of the details to clone a group census hierarchy, including optional filters, reference mappings, field overrides, and a custom context definition.

-   **[Group Census Field Mapping Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-field-mapping-input.md)**  


    Input representation of the filters and reference mapping rules used to remap fields on an existing group census in place, without creating new records.

-   **[Group Census Filters Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-filters-input.md)**  


    Input representation of the per-entity filters that scope which group census member plan records are processed.

-   **[Group Census Reference Mappings Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-reference-mappings-input.md)**  


    Input representation of the per-entity reference values saved to group census member plan records.

-   **[Member Plan Filter Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-filter-input.md)**  


    Input representation of the filter that identifies which group census member plan records to process.

-   **[Member Plan Reference Mapping Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-reference-mapping-input.md)**  


    Input representation of the reference mapping applied to group census member plan records, such as mapping a quote line item to a contract group plan or the reverse.

-   **[Members With Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-members-with-plans-input.md)**  


    Input representation of a family of group census members and their plans to add or update, including optional duplicate-detection fields, a processing flow, and configuration-rule settings.

-   **[Member With Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-with-plans-input.md)**  


    Input representation of a group census member and the insurance plans to add or update for that member.

-   **[Member Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-input.md)**  


    Input representation of an insurance plan to add or update for a group census member.

-   **[Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-attribute-input.md)**  


    Input representation of an overridden attribute value on a group census member plan.

-   **[Member Overrides Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-overrides-input.md)**  


    Input representation of the member overrides to upsert or clone on a root quote line item, including an optional context ID and target member IDs for clone operations.

-   **[Member Override Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-override-input.md)**  


    Input representation of a single member override, including the member, product or quote line item, operation, and any overridden attributes.

-   **[Override Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-override-attribute-input.md)**  


    Input representation of an attribute value to apply when you override a plan or coverage for a group census member.

-   **[Insurance Group Endorsement Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-endorsement-input.md)**  


    Input representation of the optional flow and repricing settings that are used to apply mid-term contract adjustments to member policies in a group census.

-   **[Insurance Group Adjustment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-adjustment-input.md)**  


    Input representation of the optional flow and repricing settings used to submit a bulk mid-term adjustment request for a group census. The source group census is supplied as the `{censusId}` path parameter.

-   **[Insurance Group Renewal Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-renewal-input.md)**  


    Input representation of the optional flow and repricing settings used to renew member policies for a group census.

-   **[Insurance Price Comparison Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-price-comparison-input.md)**  


    Input representation of the optional filters that scope a price comparison for a group census. Use these settings to narrow the comparison to a product category or to specific members, and to control whether to get the plan and coverage attributes in the response.

-   **[Delete Member Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-delete-member-plans-input.md)**  


    Input representation for deleting the insurance plans for a census member.

-   **[Insurance Plans Eligibility Create Context Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-plans-eligibility-post-input.md)**  


    Input representation for checking plan eligibility by creating a new context.

-   **[Insurance Plans Eligibility Update Context Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-plans-eligibility-patch-input.md)**  


    Input representation for checking plan eligibility by updating an existing context.

-   **[Insurance Group Plan Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-plan-input.md)**  


    Input representation for group census member plans and their coverages.

-   **[Contract Creation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-creation-input.md)**  


    Input representation for creating group benefits contract.

-   **[Contract Item](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-contract-item.md)**  


    Input representation for additional fields to be added to contract items.

-   **[Apex String](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-apex-string.md)**  


    Input representation for a key-value pair.

-   **[Insurance Create Quote From Contract Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-create-quote-from-contract-input.md)**  


    Input representation of the details to create a quote from an existing group benefits contract.

-   **[Insurance Generate Census Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-generate-census-input.md)**  


    Input representation of the details to generate a group census from the policies on an existing group benefits contract.

-   **[Update Group Census Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-refresh-census-input.md)**  


    Input representation of the details to update a group census from policy enrollments and endorsements on an existing group benefits contract.

-   **[Insurance Generate Refresh Census Members Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-generate-refresh-census-members-input.md)**  


    Input representation of the details to generate or update group census members from policy information on an existing group benefits contract.

-   **[Insurance Generate Refresh Census Members Additional Fields Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-generate-refresh-census-members-additional-fields.md)**  


    Input representation of the additional field values to apply to group census members during a generate or refresh census members operation.

-   **[Insurance Upsert Member Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-upsert-member.md)**  


    Input representation of a group census member and the additional field values to apply during an upsert operation.

-   **[Insurance Census Filter Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-census-filter-input.md)**  


    Input representation of the filter criteria that select which policy records to include when generating a group census from a contract.

-   **[Insurance Quote Configuration Options Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-gb-quote-config-options.md)**  


    Input representation of the details to specify whether configuration and qualification rules run when creating a quote from a contract.

-   **[Insurance Quote Item Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-quote-item.md)**  


    Input representation of the details to extend the quote created from a contract.

-   **[Insurance Issue Contract Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-issue-contract-input.md)**  


    Input representation of the details, such as the quote ID, contract dates, enrollment window, and optional term and additional fields to use to synchronously issue a group benefits contract from a quote.

-   **[Insurance Contract Item Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-item.md)**  


    Input representation of the details, such as object, product path, and field values to extend a contract when issuing it from a quote.

-   **[Insurance Contract Endorse Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-endorse-input.md)**  


    Input representation of the details, such as quote ID, endorsement effective date, optional enrollment window, and additional fields to create an endorsed contract version from a quote.

-   **[Insurance Contract Renewal Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-renewal-input.md)**  


    Input representation of the details, such as the quote ID, renewal and contract end dates, and optional enrollment window, term, target contract, and additional fields to create a renewed-term contract from a quote.

-   **[Insurance Contract Transactions Generation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-contract-generate-txn-input.md)**  


    Input representation of the date range and job name to generate contract transactions for a group benefits contract.

-   **[Group Rating Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-rating-input.md)**  


    Input representation for the Group Benefits Group Rating API.

-   **[Individual Enrollment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-individual-enrollment-input.md)**  


    Input representation for individual enrollment.

-   **[Individual Mid-Term Adjustment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-individual-mta-input.md)**  


    Input representation for applying a mid-term adjustment to a group census member's insurance policies.

-   **[Group Enrollment Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-group-enrollment-input.md)**  


    Input representation for the Group Enrollment API. Use these properties to label the asynchronous bulk enrollment job and, optionally, to specify a custom flow to run for each member of the census.

-   **[Insurance Delete Census Member Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-delete-census-mgmt-input.md)**  


    Input representation to delete census member.



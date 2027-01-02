---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76495ae25c938a2fed46f5875e20fab78d56dfa5cdf5d8a96f7d461809fd31ac
title: Census Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-census-management.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-census-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6de347b56de3f325ec0c04bea815d186a49b0e2bb848c58691e3b1bd0f919cd6
products:
  - Insurance
---

# Census Management

Create, update, clone, and map group census members and their plans.

-   **[Deep Clone Group Census (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-deep-clone.md)**  


    Clone a group census and its hierarchy, including members, member plans, and plan attributes. Use this API to copy one census data into another, apply field-level overrides, and optionally filter or remap member plan references. This API clones all reference data linked to the group census ID and supports field-level transformations to add to new values on existing data. You can apply filters to select the specific records to clone, such as filtering group census member plans by quote ID, and can use custom context definitions to include unique fields and specialized mappings.

-   **[Generate Census Information from Policies for Contract (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-generate-census-from-contract.md)**  


    Generate a group census along with member and optional plan configuration from the active policies on an existing group benefits contract. You can optionally filter based on contract group plans, contacts, or person accounts. This API runs asynchronously and returns a request ID that you can use to track the job or retry a failed run.

-   **[Update Census Information from Policies for Contract (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-upsert-members.md)**  


    Update a group census with member and optional plan configuration from the active policies on an existing group benefits contract for changes after the last census generation. You can optionally filter based on contract group plans, contacts, or person accounts. This API runs asynchronously and returns a request ID that you can use to track the job or retry a failed run.

-   **[Group Census Members With Plans (POST, PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-members-with-plans.md)**  


    Add or update a family of group census members and their insurance plans in a group census. Use POST to add members and plans, and PATCH to update an existing family and the plans associated with those members.

-   **[Insurance Bulk Census Management (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-bulk-census-management.md)**  


    Process group census data in bulk.

-   **[Insurance Census Summary Sync (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-census-summary-sync.md)**  


    Synchronize and recalculate the summary data for a group census.

-   **[Insurance Contacts and Users (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-create-contacts.md)**  


    Create contacts and portal users for group census members. The Contact record is used for linking to the appropriate policy for policy association, and the corresponding portal user is created to allow the member to log in to the community portal.

-   **[Insurance Group Census Members (POST, PATCH, DELETE)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-census-management.md)**  


    Add (POST) and update (PATCH) group census members. Delete all census members for the specified group census ID.

-   **[Insurance Group Census Members Delete (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-census-management-delete.md)**  


    Delete one or more census members of the specified group census ID.

-   **[Insurance Member Eligible Plans (GET)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-get-member-eligible-plans.md)**  


    Get the contract group plans for which a group census member and their dependents are eligible.

-   **[Insurance Member Plans (POST, PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-member-plans-management.md)**  


    Create and update insurance plans for a group census member.

-   **[Insurance Member Plans Delete (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-delete-member-plans.md)**  


    Delete specified plans for a group census member.

-   **[Insurance Person Accounts and Users (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-accounts-create.md)**  


    Create person accounts and portal users for group census members. The Person Account is used for linking to the appropriate policy for policy association, and the corresponding portal user is created to allow the member to log in to the community portal.

-   **[Insurance Plans Eligibility Check (POST, PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-invoke-enrollment-rules.md)**  


    Evaluate product configuration rules for a group census member based on their selected plan and coverage options during initial enrollment (POST). Reevaluate plan eligibility for a group census member when plans are added or removed (PATCH).

-   **[Group Census Member Plan Field Mapper (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-map-fields.md)**  


    Map fields on existing member plans for a group census to the corresponding quote or contract records without creating new records. Use this resource to remap references from quote records to contract records, or from contract records back to quote records. This API lets you reuse the same census across the quote-to-contract lifecycle and vice versa. The API runs asynchronously and returns a request ID that you can use to track the job status.

-   **[Update Group Census (PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-refresh-census.md)**  


    Update a group census from policy enrollments and endorsements on an existing group benefits contract for a specified date range. This API runs asynchronously and returns a request ID that you can use to track the job or retry a failed run.



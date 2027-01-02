---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 700578fb373c0be8a6f3a2c643dbcf1863b1a688d8f1e1aa15c8dcc271059621
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/insurance-claim-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-claim-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8add496960e1a138af9cb717dbe234aee6534217c9c1e740277c5a73b7d08227
products:
  - Insurance
---

# Resources

Learn more about the available Insurance Claims API.

-   **[Bulk Pay Claim Coverage Payment Details (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-bulk-pay-claim-coverage-payment-detail.md)**  


    Initiate asynchronous payment processing for claim coverage payment detail records in bulk. Specify the claim coverage payment detail IDs you want to process for payment, and the API validates access, enqueues work, and returns an identifier you can use to track the bulk job.

-   **[Calculate or Recalculate Adjustments (POST, PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-calculate-adjustments.md)**  


    Calculate adjustments for a new loss item (POST) or recalculate adjustments for an existing payment detail record (PATCH) under a claim coverage.

-   **[Cancel Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-cancel-claim-coverage-payment-detail.md)**  


    Cancel payment for a claim coverage payment detail record.

-   **[Check Financial Authority (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-check-financial-authority.md)**  


    Check whether the current user has sufficient financial authority to approve a claim coverage payment detail. The API matches a User Financial Authority (UFA) record to the payment detail’s product and financial type, compares the adjusted amount to the user’s maximum approval amount, and sets the payment detail status to Pending Authority when the limit is exceeded and a manager is available.

-   **[Claim (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-claim.md)**  


    Create a claim.

-   **[Claim (GET, PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-claim.md)**  


    Get or update a claim record and its associated claim items and participants.

-   **[Claim Coverage (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-claim-coverage.md)**  


    Create a claim coverage record for the specified claim.

-   **[Claim Coverage (PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-update-claim-coverage.md)**  


    Update a specific claim coverage record.

-   **[Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-claim-coverage-payment-detail.md)**  


    Create a claim coverage payment detail record. This also generates the related records for the Insurance Policy Limit Tracking and Claim Coverage Payment Adjustment records if applicable.

-   **[Claim Coverage Payment Detail Edit (PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-edit-claim-coverage-payment-detail.md)**  


    Update an existing Claim Coverage Payment Detail (CCPD) record for both loss and expense types.

-   **[Delete Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-delete-claim-coverage-payment-detail.md)**  


    Remove unpaid claim coverage payment details by updating the status to Deleted. The API reverses the insurance policy limit tracking data to roll back consumption for the type Loss.

-   **[Field Set Fields (GET)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-field-set-fields.md)**  


    Get the fields of a field set by the field set ID and object name.

-   **[Policy Limits (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-generate-policy-limits.md)**  


    Create insurance policy limit records for the specified policy based on its defined product attributes and coverages.

-   **[Insurance Policy Limit Current Standings (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-calculate-policy-limit-standings.md)**  


    Get the calculated current standings (consumption status) for all applicable insurance policy limits. This API retrieves standings based on the policy, claim, claim coverage as well as policy coverage, insurance policy participant, and insurance policy asset.

-   **[Pay Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-pay-claim-coverage-payment-detail.md)**  


    Process the payment for a claim coverage payment detail record.

-   **[Pay Ex Gratia Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-pay-ex-gratia-claim-coverage-payment-detail.md)**  


    Process a discretionary ex gratia payment for a claim coverage payment detail, enabling payment even when coverage or policy limits are exceeded.

-   **[Process Policy Limits (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-process-policy-limits.md)**  


    Process the policy limits for a loss item in a claim by using the current standings of the insurance policy limits.

-   **[Verify Policy Coverage (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-verify-policy-coverage.md)**  


    Verify the applicability of a policy coverage for a specified loss date under an insurance policy, so that only eligible coverages are processed for claims.



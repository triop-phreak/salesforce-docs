---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 552b36e968f6cbdc8ddba54a59194f44b5c601e6f1760002a54957ac5662ab2b
title: Policy Lifecycle Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-policy-lifecycle-management.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-policy-lifecycle-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8ab71bb1aa08c1aadc015d092d7e4efa563fdca56ce30f07e570c8ca81e3564
products:
  - Insurance
---

# Policy Lifecycle Management

Enroll members, apply mid-term adjustments, and renew member policies.

-   **[Group Enrollment (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-group-enrollment.md)**  


    Enroll all members of a group census in their selected group benefit insurance plans as a single asynchronous bulk operation. The API response returns the ID of the bulk request so that you can track the enrollment job.

-   **[Policy Renewals (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-renew-policies.md)**  


    Renew insurance policies of group census members for a contract renewal. This API creates insurance policies under the renewed contract for each primary census member in the specified group census, links the new policies to their previous policies, and records renewal transactions. The API runs asynchronously and returns a request ID that you can use to track the job status.

-   **[Individual Enrollment and Policy Adjustment (POST, PUT)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-individual-enrollment.md)**  


    Enroll a group census member along with their dependents in the specified group insurance plan and coverages, creating the necessary policy records (POST). Apply mid-term adjustment to manage new hires, terminations or benefits changes due to life events, such as birth, marriage, and promotions (PUT). For both the operations, use the standard flow that manages person account and contact creation, optional pricing, and policy creation or adjustment, or provide a custom flow based on your business needs.

-   **[Policy Management for Member Mid-Term Adjustment (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-member-plan-adjustment.md)**  


    Apply mid-term adjustments to member policies in bulk to support new hires, terminations, or life events such as birth, marriage, or promotions. You can use the existing flow or provide a custom flow with custom actions. This API runs asynchronously and returns an ID to track the job.

-   **[Member Policies Adjustment for Contract Endorsement (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-apply-contract-adjustment.md)**  


    Apply mid-term contract adjustments to the eligible member policies. Use this resource after an endorsed contract version is created so that member policies reflect the contract changes. This API runs asynchronously and returns a request ID that you can use to track the job status.



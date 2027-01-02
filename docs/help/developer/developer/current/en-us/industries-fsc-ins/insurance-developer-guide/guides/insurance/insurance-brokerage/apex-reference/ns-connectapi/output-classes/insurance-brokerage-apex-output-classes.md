---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5fc2d69b4414645f9a9e86a4c147318994b20809e02c869f97ef5340651318b
title: ConnectApi Output Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/insurance-brokerage-apex-output-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-brokerage-apex-output-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb8ac2f6c79c62ed96f207b6ae06f4b01aeccb86bba07cfc9a36b95f61f41627
products:
  - Insurance
---

# ConnectApi Output Classes

Most `ConnectApi` methods return instances of `ConnectApi` output classes.

All properties are read-only, except for instances of output classes created within the test code.

All output classes are concrete unless marked abstract in this documentation.

All concrete output classes have no-argument constructors that you can invoke only from the test code. See [Testing ConnectApi Code](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectAPI_TestingApex.htm).

Insurance Brokerage includes these Apex output classes.

-   **[ConnectApi.InsuranceCommissionProcessingOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-commission-processing-output.md)**  


    Output representation details of the commission processing resource.

-   **[ConnectApi.InsuranceOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-output.md)**  


    Output representation details of the bulk operations of the insurance policies.

-   **[ConnectApi.InsurancePolicyBulkOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-bulk-output.md)**  


    Output representation details of the bulk cancel policy resource.

-   **[ConnectApi.InsurancePolicyProcessOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-process-output.md)**  


    Output representation details of the insurance policy renewal resource.

-   **[ConnectApi.InsuranceTransactionBillingOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-transaction-billing-output.md)**  


    Output representation of the result of creating billing schedules from an insurance transaction.

-   **[ConnectApi.InsurancePolicyOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-output.md)**  


    Output representation of the insurance policy proration or rollup result.

-   **[ConnectApi.InsurancePolicyReinstatementRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-reinstatement.md)**  


    Output representation for the reinstate policy response. Contains the reinstated policy ID, the transaction ID, and any errors that occurred during the reinstatement process.

-   **[ConnectApi.InsurancePolicyIssueOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-issue-output.md)**  


    Output representation for the issue or endorse policy response. Contains the transaction ID and any errors that occurred during the process.

-   **[ConnectApi.InsurancePolicyDraftOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-draft-output.md)**  


    Output representation for the endorsement draft response. Contains the policy ID of the created draft and any errors that occurred during the process.

-   **[ConnectApi.InsurancePolicyCancellationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-insurance-policy-cancellation.md)**  


    Output representation for the cancel policy response. Contains the transaction ID, a list of impacted policy versions, and any errors that occurred during the cancellation process.

-   **[ConnectApi.PremiumPreviewRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-premium-preview.md)**  


    Output representation of a draft-state premium preview, including the policy ID and per-node rolled-up amount results.

-   **[ConnectApi.PremiumPreviewResultRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-premium-preview-result.md)**  


    Output representation of per-node result from a draft-state premium preview, including rolled-up amounts or per-node errors.

-   **[ConnectApi.PremiumPreviewAmountsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-premium-preview-amounts.md)**  


    Output representation of the rolled-up standard and term premium amounts for a single policy-hierarchy node.



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c4d46b5c1a606a38a7bc1ee432af6b973664dbdc0de6672b639a7e777422de1
title: ConnectApi Output Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/output-classes/insurance-policy-apex-output-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-apex-output-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e92bd2aa90726aa6c6cce19dece55bbce19f8c2d8edd90ea852acb982a8261ef
products:
  - Insurance
---

# ConnectApi Output Classes

Most `ConnectApi` methods return instances of `ConnectApi` output classes.

All properties are read-only, except for instances of output classes created within test code.

All output classes are concrete unless marked abstract in this documentation.

All concrete output classes have no-argument constructors that you can invoke only from test code. See [Testing ConnectApi Code](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectAPI_TestingApex.htm).

Insurance Policy Administration includes these Apex output classes.

-   **[ConnectApi.CancelPolicyOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-cancel-policy-output.md)**  


    Output representation details of cancel policy, such as impacted policy versions and refund associated with the cancellation.

-   **[ConnectApi.ErrorDetailsOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-error-details-output.md)**  


    Output representation of the error details, such as error code and error message.

-   **[ConnectApi.ErrorOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-error-output.md)**  


    Output representation details of the error encountered while processing the request.

-   **[ConnectApi.GetPolicyOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-get-policy-output.md)**  


    Output representation of the policy details.

-   **[ConnectApi.OutOfSequenceEndorsePolicyOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-out-of-sequence-endorse-policy.md)**  


    Output representation for out of sequence endorsement output representation.

-   **[ConnectApi.PolicyAsyncRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-multi-root-renew-policy-async-output.md)**  


    Output representation for multi-root policy renewal asynchronous operations.

-   **[ConnectApi.PolicyOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-policy-output.md)**  


    Output representation of the policy details.

-   **[ConnectApi.RefundOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-refund-output.md)**  


    Output representation of the refund payment.



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88636730bd92e7a31cbd108a0feac3225eba7fd76cf3b63bb262c18aa193bb67
title: Flow for Insurance Policy Administration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/metadata-types/insurance-policy-administration-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-administration-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da02ea761bd8408ddc5dfbd0c6c4b25459474f822384397f929afe4fa69c4310
products:
  - Insurance
---

# Flow for Insurance Policy Administration

Represents the metadata associated with a flow. Use Flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Insurance Policy Administration exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required.

    The action type. Additional valid values only for Insurance Policy Administration include:

    -   `cancelInsurancePolicy`—Cancel an insurance policy by using a set of user inputs that represent policy details.
    -   `createOutOfSeqPlcyEndorsement`—Create an out-of-sequence endorsement for an insurance policy.
    -   `endorseInsurancePolicy`—Endorse an insurance policy by using a set of user inputs that represent policy details.
    -   `endorseMultiRootInsPolicy`—
    -   `getInsurancePolicy`—Get the details of an insurance policy.
    -   `issueInsurancePolicy`— Issue an insurance policy by using a set of user inputs that represent policy details.
    -   `issueMultiRootInsPolicy`—
    -   `reinstateInsurancePolicy`—Reinstate a previously canceled insurance policy.
    -   `renewInsurancePolicy`—Renew an insurance policy by using a set of user inputs that represent policy details.
    -   `renewMultiRootInsPolicy`—
    -   `renewInsurancePolicies`—Renew insurance policies in bulk.


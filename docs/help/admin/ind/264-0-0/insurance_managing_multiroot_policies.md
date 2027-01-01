---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 816b46531c61e5cfb64875a90f88fae9be3d0cc9cee3e3ff01fbea2644b598fd
title: Managing Multiroot Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_managing_multiroot_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_managing_multiroot_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5030918b38d1a95188bb64723944fbdf3f11fc2d16527e876f24644533bfcc87
description: Multiroot policies help insurance carriers enhance their product offerings by bundling multiple insurance products, such as auto and home insurance, into a single policy. This approach provides versatile coverage options that you can market and sell as a unified package.
products:
  - Insurance
release: "264"
---
# Managing Multiroot Policies

Multiroot policies help insurance carriers enhance their product offerings by bundling multiple insurance products, such as auto and home insurance, into a single policy. This approach provides versatile coverage options that you can market and sell as a unified package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Professional</strong>,&nbsp;<strong>Enterprise</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;editions with the Insurance Industries managed package.</td></tr></tbody></table>

As part of the multiroot policy services, you can:

- Create multiroot insurance policies from multiroot quotes by using the `InsPolicyService.createMultiRootPolicy` service.
- Modify existing multiroot policies based on evolving user needs by using the `InsPolicyService.createMultiRootPolicyVersion` service.This service includes adding or removing root products, ensuring that the policy remains relevant and valuable over time.
- Create an endorsement quote from a multiroot policy by using the `InsQuoteService.createEndorsementQuote` service.
- Manage all transactions related to these policies.The streamlined management of bundled policies simplifies internal operations, reducing administrative overhead, and improving efficiency.
- Retrieve the status of asynchronous policy administration jobs by using the `InsPolicyService.getPolicyAsyncJobStatus` service.

- **[Hierarchical Structure and Features of Multiroot Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_features_multiroot_policies.htm&release=264.0.0&type=5)**  
    Multiroot policies are organized in a hierarchical structure. A parent policy serves as the primary entity, connecting to multiple child policies, each representing a specific insurance product within the bundle. This approach provides a clear and comprehensive representation of the entire multiroot policy.
- **[Support for Additional Fields](https://help.salesforce.com/s/articleView?id=ind.insurance_additional_fields_support_multiroot_policies.htm&release=264.0.0&type=5)**  
    Use the additional fields option to include custom fields or override Quote fields in both parent and child multiroot policies.
- **[Considerations and Limitations](https://help.salesforce.com/s/articleView?id=ind.insurance_limitations_for_multiroot_policies.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind about multiroot policies.

#### See Also

- [InsPolicyService:createMultiRootPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicy.htm&type=5&language=en_US)
- [InsPolicyService:createMultiRootPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createmultirootpolicyversion.htm&language=en_US)
- [InsQuoteService:createEndorsementQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice_createendorsementquote.htm&language=en_US)
- [InsPolicyService:getPolicyAsyncJobStatus](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_getpolicyasyncjobstatus.htm&language=en_US)
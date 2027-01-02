---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 566faf5e9fe9c8cc446fa9a287de392183d60e20752ae43bfc53db239ceb5ff5
title: ConnectApi.RenewInsurancePoliciesIAInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-renew-ins-policy-async-i-a-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-renew-ins-policy-async-i-a-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15b4eddd0982bfe7d8ce940ace057e72a50d4b97223085843ae363b09d443ea8
products:
  - Insurance
---

# ConnectApi.RenewInsurancePoliciesIAInputRep

An Apex ConnectApi.RenewInsurancePoliciesIAInputRep record that contains the details of the insurance policies to be renewed.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`execute​ConfigurationRules`|Boolean|Indicates whether the configuration rules for renewal must be executed (`true`) or not (`false`).|Optional|64.0|
|`execute​Pricing`|Boolean|indicates whether to execute pricing during the policy renewal process (`true`) or not (`false`). The default value is `true`.|Optional|67.0|
|`execute​QualificationRules`|Boolean|Indicates whether the qualification rules for renewal must be executed (`true`) or not (`false`).|Required for quote renewals.|64.0|
|`fieldSetIds`|[`Field​SetIdsInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-field-set-ids-input-re.md)|Input representation of field set IDs.|Optional|64.0|
|`flow​APINameWithNamespace`|String|The API name of the flow to execute changes before each policy or quote renewal process. Include the namespace prefix, if any.|Optional|64.0|
|`issueQuote`|Boolean|Indicates whether the renewal quote must be issued (`true`) or not (`false`).|Optional|64.0|
|`jobIdentifier`|String|A unique ID of the batch job that's used to monitor and generate reports using Custom Report Type. The maximum length is 50 characters.|Required|64.0|
|`policyId`|String|ID of the insurance policy to be renewed.|Required|64.0|
|`priceBookId`|String|ID of the price book that's used to renew policies. Defaults to the Standard Price Book record ID if no value is provided.|Required for quote renewals.|64.0|
|`product​SellingModel`|String|The model that's used to offer the product, such as one-time or term-based. The default is one-time if no value is provided.|Required for quote renewals.|64.0|
|`sameTenure`|Boolean|Indicates whether the same tenure must be set for renewal as original policy (`true`) or not (`false`).|Optional|64.0|


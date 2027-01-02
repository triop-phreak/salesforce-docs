---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90ddb5d16cf4ce26af398bde15fa6ca2c50df9e748771449e53d63526a6e019e
title: ConnectApi.InsurancePolicyBulkRenewInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-bulk-renew.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-bulk-renew.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65b668990683877763b98940d2c50dd35b264821e63dd1bf8a7ab587e0e95b9a
products:
  - Insurance
---

# ConnectApi.InsurancePolicyBulkRenewInputRepresentation

Input representation details of the renew insurance policies in bulk resource. The input includes the list of insurance policy IDs to be renewed and the details of the associated fields of the insurance policies.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fieldValueMap`|`Object`|JSON object that contains the name-value pairs that store the details of the insurance policy.|Required|64.0|
|`insurance​PolicyIds`|`Object`|List of insurance policy IDs.|Required|64.0|


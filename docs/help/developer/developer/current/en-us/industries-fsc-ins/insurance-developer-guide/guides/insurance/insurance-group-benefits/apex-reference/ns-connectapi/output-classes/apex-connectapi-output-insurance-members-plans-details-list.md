---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5814d9a10ef8875da1fb63ffd3c4d36d61af187a44eaa67d80254f03a886077b
title: ConnectApi.InsuranceMembersPlansDetailsListRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-members-plans-details-list.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-members-plans-details-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 533bb16affa2025dd89af5190c0006822725afcd76148bfbcc65372d2706dbc8
products:
  - Insurance
---

# ConnectApi.InsuranceMembersPlansDetailsListRepresentation

A wrapper for a list of members and their eligible plans.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`values`|List\<[`ConnectApi.InsuranceGetMemberPlansOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-get-member-plans.md)>|List of members (primary and dependent) and their associated eligible plans or errors.|65.0|


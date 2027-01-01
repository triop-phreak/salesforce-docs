---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75f0f34b1b43aaa064f7d13a762412f20751b4cc05612ac56751330108ddb53f
title: New Connect REST APIs in Insurance Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ins_brokerage_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ins_brokerage_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea7d2c228c80b65438b887197ca846448f30486dfa7a51c452caede8981897f8
description: Simplify insurance billing by calculating prorated policy values and executing data rollups for specific policies for insurance carriers. Issue, endorse, cancel, and reinstate individual insurance policies.
products:
  - Cross Cloud
release: "262"
---
# New Connect REST APIs in Insurance Brokerage

Simplify insurance billing by calculating prorated policy values and executing data rollups for specific policies for insurance carriers. Issue, endorse, cancel, and reinstate individual insurance policies.

Issue an insurance policy

Make a PATCH request to the `/connect/insurance/brokerage/policies/policyId/issue` resource.

New response body: Insurance Policy Issue Details

Endorse an insurance policy or create a draft endorsement

Make a POST or PATCH request to the `/connect/insurance/brokerage/policies/policyId/endorse` resource.

New request body: Insurance Policy Draft Input

New response body for POST: Insurance Policy Draft Response

New response body for PATCH: Insurance Policy Issue Details

Cancel an insurance policy

Make a PATCH request to the `/connect/insurance/brokerage/policies/policyId/cancel` resource.

New request body: Insurance Policy Cancellation Input

New response body: Insurance Policy Cancellation Response

Reinstate a canceled insurance policy

Make a POST request to the `/connect/insurance/brokerage/policies/policyId/reinstate` resource.

New request body: Insurance Policy Reinstatement Input

New response body: Insurance Policy Reinstatement Response

#### See Also

- [_Insurance Developer Guide_: Insurance Brokerage Business APIs](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_brokerage_business_apis_resources.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6074a571f22e34b398d7123442697e09f812cd81b3c333b29cbbbd8a9eeabee9
title: New Connect REST APIs in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_connect_api_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bdf8c9af7249cd8d940128fc99ffc4c341e60e7918d5bd1dab170caddc792a5
description: Check whether the current user has sufficient financial authority to approve a claim coverage payment detail.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Insurance Claims Management

Check whether the current user has sufficient financial authority to approve a claim coverage payment detail.

Check whether the current user has sufficient financial authority to approve a claim coverage payment detail

Make a POST request to the `/connect/insurance/claims/payment-details/paymentDetailId/check-financial-authority` resource.

New response body: Check Financial Authority

#### See Also

- [_Insurance Developer Guide_: Check Financial Authority (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_check_financial_authority.htm)
- [_Insurance Developer Guide_: Check Financial Authority](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_check_financial_authority.htm)
- [_Insurance Developer Guide_: Claim Financial Reserve Limit (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_create_claim_fincl_reserve_limit.htm)
- [_Insurance Developer Guide_: Claim Financial Reserve Limit Input](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_requests_claim_fincl_reserve_limit_input.htm)
- [_Insurance Developer Guide_: Claim Financial Reserve Limit](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_claim_fincl_reserve_limit.htm)
- [_Insurance Developer Guide_: Claim Financial Reserve Limit (PATCH)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_edit_claim_fincl_reserve_limit.htm)
- [_Insurance Developer Guide_: Edit Claim Financial Reserve Limit Input](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_requests_edit_claim_fincl_reserve_limit_input.htm)
- [_Insurance Developer Guide_: Edit Claim Financial Reserve Limit](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_responses_edit_claim_fincl_reserve_limit.htm)
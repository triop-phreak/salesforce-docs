---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23c65360d4411c8163ec695466df9ece8bfe30e51e8efab8ca7285c561bd7494
title: Changed Connect REST API Request Bodies in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management_changed_connect_api_request_bodies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_connect_api_request_bodies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13d8f5ffba55ef8ea88877f3372911508a6fdc23f8c7c8ab254b42b3569379e1
description: Set loss and expense reserves when you create or update a claim, and control which pre-payment checks run when you pay or make an ex gratia payment for a claim coverage payment detail.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect REST API Request Bodies in Insurance Claims Management

Set loss and expense reserves when you create or update a claim, and control which pre-payment checks run when you pay or make an ex gratia payment for a claim coverage payment detail.

Claim Input

This request body has these new properties.

- `expenseReserveAdjustmentReason`—Reason for the expense reserve adjustment.
- `expenseReserveAmount`—Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.
- `lossReserveAdjustmentReason`—Reason for the loss reserve adjustment.
- `lossReserveAmount`—Amount that's reserved to cover a potential payment for a loss.

Pay Claim Coverage Payment Detail Input

This request body has this new property.

- `options`—Options to control the pre-payment checks.

Bulk Pay Claim Coverage Payment Details Input

This request body has this new property.

- `options`—Options to control the pre-payment checks.

Pay Ex Gratia Claim Coverage Payment Detail Input

This request body has this new property.

- `options`—Options that control which pre-payment checks run.

#### See Also

- [_Insurance Developer Guide_: Claim Input](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_requests_claim_input.htm)
- [_Insurance Developer Guide_: Claim (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_create_claim.htm)
- [_Insurance Developer Guide_: Claim (GET, PATCH)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_claim.htm)
- [_Insurance Developer Guide_: Pay Claim Coverage Payment Detail Input](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_requests_pay_claim_coverage_payment_detail_input.htm)
- [_Insurance Developer Guide_: Pay Claim Coverage Payment Detail Options Input](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_requests_pay_claim_coverage_payment_detail_options_input.htm)
- [_Insurance Developer Guide_: Pay Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_pay_claim_coverage_payment_detail.htm)
- [_Insurance Developer Guide_: Pay Ex Gratia Claim Coverage Payment Detail Input](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_requests_pay_ex_gratia_claim_cvr_payment_detail_input.htm)
- [_Insurance Developer Guide_: Pay Ex Gratia Claim Coverage Payment Detail (POST)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_pay_ex_gratia_claim_coverage_payment_detail.htm)
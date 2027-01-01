---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406457a0a444f0c88d54273401ea0f29da25cca467e363789e2d64c53033a543
title: New Connect in Apex Methods in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management_connect_in_apex_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_connect_in_apex_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2719be06ac9bcfa0928c47540475e9189a92b7fa18b02527d076dff1f5cdbdd
description: Check whether the current user has sufficient financial authority to approve a claim coverage payment detail by using these Connect in Apex methods.
products:
  - Cross Cloud
release: "264"
---
# New Connect in Apex Methods in Insurance Claims Management

Check whether the current user has sufficient financial authority to approve a claim coverage payment detail by using these Connect in Apex methods.

These methods are added to the existing `ConnectApi.InsuranceClaimFamily` class.

Check whether the current user has sufficient financial authority to approve a claim coverage payment detail

Use the `CheckFinancialAuthority(paymentDetailId)` method.

New output class: `ConnectApi.CheckFinancialAuthorityRep`

#### See Also

- [_Insurance Developer Guide_: CheckFinancialAuthority](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_ConnectAPI_InsuranceClaimFamily_CheckFinancialAuthority.htm)
- [_Insurance Developer Guide_: ConnectApi.CheckFinancialAuthorityRep](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_check_financial_authority_rep.htm)
- [_Insurance Developer Guide_: CreateClaimFinclReserveLimit](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_ConnectAPI_InsuranceClaimFamily_CreateClaimFinclReserveLimit.htm)
- [_Insurance Developer Guide_: ConnectApi.ClaimFinclReserveLimitInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_claim_fincl_reserve_limit.htm)
- [_Insurance Developer Guide_: ConnectApi.ClaimFinclReserveLimitRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_claim_fincl_reserve_limit.htm)
- [_Insurance Developer Guide_: EditClaimFinclReserveLimit](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_ConnectAPI_InsuranceClaimFamily_EditClaimFinclReserveLimit.htm)
- [_Insurance Developer Guide_: ConnectApi.EditClaimFinclReserveLimitInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_input_edit_claim_fincl_reserve_limit.htm)
- [_Insurance Developer Guide_: ConnectApi.EditClaimFinclReserveLimitRepresentation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_connectapi_output_edit_claim_fincl_reserve_limit.htm)
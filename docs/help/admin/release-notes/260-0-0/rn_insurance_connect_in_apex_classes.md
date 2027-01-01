---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d686b8a0e614406d8bc7dbc5f03baff727a7883f6a2fa7b20688076ac6e0138
title: New Connect in Apex Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_insurance_connect_in_apex_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_connect_in_apex_classes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b7e9d1d3c1f96c2723a46c2e6c5a7fa49c95964a7ed9834c9848ac7df991359
description: Use the new methods to manage multi-root insurance policies, claims, and billing schedules.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect in Apex Classes

Use the new methods to manage multi-root insurance policies, claims, and billing schedules.

## Insurance Brokerage

These new methods are available in the existing `ConnectApi.InsuranceBrokerageFamily` class.

Create billing schedules from an insurance transaction

`createBillingSchedulesFromTransaction(InsuranceTransactionBillingInput)`

New input class: `ConnectApi.InsuranceTransactionBillingInputRepresentation`

New output class: `ConnectApi.InsuranceTransactionBillingOutputRepresentation`

## Insurance Claims Management

These new methods are available in the existing `ConnectApi.InsuranceClaimFamily` class.

Modify an existing claim coverage payment detail record

`EditClaimCoveragePaymentDetail(EditClaimCoveragePaymentDetailInput, claimId, coverageId, paymentDetailId)`

New input class: `ConnectApi.EditClaimCvrPaymentDetailInputRep`

New output class: `ConnectApi.EditClaimCoveragePaymentDetailRep`

Pay an ex gratia amount for a claim coverage payment detail record

`PayExGratiaClaimCvrPaymentDetail(claimId, coverageId, paymentDetailId, PayExGratiaClaimCvrPaymentDetailInput)`

New input class: `ConnectApi.PayExGratiaClaimCvrPaymentDetailInputRep`

New output class: `ConnectApi.PayExGratiaClaimCvrPaymentDetailRep`

Recalculate adjustments for an existing payment detail record

`RecalculateAdjustments(claimId, coverageId, RecalculateAdjustmentsInput)`

New input class: `ConnectApi.RecalculateAdjustmentsInputRep`

## Insurance Policy Administration

These new methods are available in the existing `ConnectApi.InsurancePolicyAdminFamily` class.

Create a multi-root insurance policy asynchronously

`MultiRootIssuePolicy(IssuePolicyInput)`

New output class: `ConnectApi.PolicyAsyncRepresentation`

Endorse a multi-root insurance policy asynchronously

`MultiRootEndorsePolicy(EndorsePolicyInput, policyId)`

New output class: `ConnectApi.PolicyAsyncRepresentation`

Renew a multi-root insurance policy asynchronously

`MultiRootRenewPolicy(RenewPolicyInput, policyId)`

New output class: `ConnectApi.PolicyAsyncRepresentation`

#### See Also

- [_Insurance Developer Guide_: InsuranceBrokerageFamily Methods](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_ConnectAPI_InsuranceBrokerageFamily_methods.htm)
- [_Insurance Developer Guide_: InsuranceClaimFamily Methods](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_ConnectAPI_InsuranceClaimFamily_methods.htm)
- [_Insurance Developer Guide_: InsurancePolicyAdminFamily Methods](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/apex_ConnectAPI_InsurancePolicyAdminFamily_methods.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6db210d99bb5b343f048a7a8b25f0466117bdc92b5765f79d2910abeebc53ac7
title: Claim Coverage Payment Detail Edit (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-edit-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-edit-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee2ec506e85f6e3d1e5612bcbdfbccd44a6570445b51f809728a50e01c10325a
products:
  - Insurance
---

# Claim Coverage Payment Detail Edit (PATCH)

Update an existing Claim Coverage Payment Detail (CCPD) record for both loss and expense types.

For loss-type payments, the system automatically re-evaluates the claim by reversing previously applied limits and recalculating adjustments, such as deductible and copay before saving the updated payment. For expense-type payments, you can update fields, such as claim amount and recipient. These updates don't recalculate adjustments or policy limits.

Before using this API, you must call the [Recalculate Adjustments (PATCH)](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_calculate_adjustments.htm) API to get the adjusted amount, and then use that value in the request body of the edit CCPD API.

## Resource

`{claimId}`, `{coverageId}`, and `{paymentDetailId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details/{paymentDetailId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx0000000001CAA/coverages/0kPxx0000000001CAA/payment-details/0l2xx0000000001CAA
```

## Available Version

66.0

## HTTP Methods

PATCH

## Path Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim.|Required|66.0|
|`coverageId`|String|ID of the coverage that applies to the claim.|Required|66.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record.|Required|66.0|

## Request Body for PATCH


[Edit Claim Coverage Payment Detail Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-edit-claim-cvr-payment-detail-input.md)

## Response Body for PATCH

[Edit Claim Coverage Payment Detail Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-edit-claim-coverage-payment-detail.md)


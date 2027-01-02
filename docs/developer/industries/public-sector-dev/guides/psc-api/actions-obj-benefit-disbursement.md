---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9e9f09b7fa50acc601a78e68f3fc1aeadc8ea336089f022026ca0d18f60288c
title: Benefit Disbursement Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/actions-obj-benefit-disbursement.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-benefit-disbursement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee8e4e9f175330e6fea0ee02974a2237e4a13e04de71514c54870116eb4a2026
products:
  - Public Sector
---

# Benefit Disbursement Action

Create a benefit disbursement for an eligible benefit assignment. For example, create a benefit disbursement request to offer monetary benefits through direct cash assistance or subsidies.

This action is available in API version 57.0 and later.

## Special Access Rules

To access the Benefit Disbursement action, your org must have the `Program and Benefit Management Access` and `Benefit Disbursement Access` permission set licenses.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/createBenefitDisbursement`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: GET, POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`benefitAssignmentId`|ID|Required.<br/>The ID of the benefit assignment to be disbursed.|
|`defaultApprovalStatus`|string|Required.<br/>Approval status of the benefit disbursement that’s created or previewed. Possible values are:<br/><ul><li>`Approved`</li><li>`In Review`</li><li>`Not Applicable`</li><li>`Pending`</li><li>`Rejected`</li></ul>|
|`disbursementType`|string|Number of disbursements to be previewed. Possible values are:<ul><li>`SINGLE`</li><li>`ALL`</li></ul><br/>A `SINGLE` disbursement type creates a preview of a single or one-time disbursement, whereas an `ALL` disbursement type creates a preview of a recurring disbursement.|
|`isPreview`|boolean|Required.<br/>Indicates whether a preview of the disbursement details is created (`false`) or not (`true`).|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`benefitDisbursementIaOutput`|string|The Apex output type that contains nested arrays in JSON format with details of the disbursement that’s created or is to be previewed for the benefit assignment.<br/>The `benefitDisbursementIaOutput` output type contains an array of the `BenefitDisbursementIAOutput` Apex class. This output representation contains an array of the `BenefitDisbursementDetail` fields, while an array of `BenefitDisbursementAdjDetail` is contained in `BenefitDisbursementDetail`.|

## Example

**GET**

This example shows how to get the details of the Benefit Disbursement action type.


```nolang
curl --include --request GET \
--header "Authorization: Authorization: Bearer 00DR...xyz" \
--header "Content-Type: application/json" \
"https://instance.salesforce.com/services/data/v57.0/actions/standard/createBenefitDisbursement"
```

**POST**

Here’s a request for the Benefit Disbursement action.


```nolang
{
   "inputs":[{
      "benefitAssignmentId" : "0nDxx0000000001EAA",
      “isPreview” : true,
      "disbursementType" : "SINGLE",
      "defaultApprovalStatus" : "Approved"
   }]
}
```

Here’s a response for the Benefit Disbursement action.


```nolang
[
   {
      "actionName" : "createBenefitDisbursement",
      "errors" : null,
      "isSuccess" : true,
      "outputValues" : {
          "resultantDisbursements": {
             "benefitAssignmentId": "0nDxx0000000001EAA",
             "benefitDisbursements": [{
                  "approvalStatus": "Approved",
                  "benefitDisbursementAdjs": [{
                      "adjustmentAmount": 100.0,
                      "adjustmentReason": "sample reason",
                      "benefitAssignmentAdjustmentId": "baaId",
                      "id": "bdAdj"
                   }],
                   "entitlementAmount": 800.0,
                   "id": "bdAdj",
                   "paymentStatus": null
              }],
              "previewMode": true
          }
       }
   }]
```

**See Also**  


-   [*Salesforce Help*: Assign and Disburse Benefits to Eligible Applicants](https://help.salesforce.com/s/articleView?id=ind.psc_assign_benefits.htm&type=5)


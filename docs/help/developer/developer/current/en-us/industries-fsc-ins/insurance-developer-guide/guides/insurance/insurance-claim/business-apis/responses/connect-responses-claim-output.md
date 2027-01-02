---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d89533d014198646e1c833486787c3ad94e1e2437c4914dc356de8b34caaa212
title: Claim Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-claim-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-claim-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e061459ecbc16c03911ea5a8c452fcf5cfa840c02227c67858fef73b72d07c
products:
  - Insurance
---

# Claim Details

Output representation for the details of a claim record.

## JSON Example


```nolang
{
  "claimId": "0Zkxx000000001dEAA",
  "name": "Claim for Auto Accident",
  "accountId": "001xx000003DGQyAAO",
  "insurancePolicyId": "0YTx0000000001qEAA",
  "lossDate": "2025-09-13",
  "expenseReserveAmount": 750.50,
  "lossReserveAmount": 5000.00,
  "claimAttributes": [
    {
      "apiName": "PoliceReportNumber",
      "value": "SF-2025-09-13-00123"
    }
  ],
  "participants": [
    {
      "id": "0kaxx000000001dEAA",
      "instanceKey": "part1",
      "contactId": "003xx000003DGQyAAO",
      "roles": [
        "Driver"
      ]
    }
  ],
  "items": [
    {
      "id": "0koxx000000001dEAA",
      "instanceKey": "item_vehicle_bumper_01",
      "name": "Damaged Front Bumper",
      "productCode": "AUTO-BUMPER-SEDAN",
      "category": "Auto Physical Damage",
      "insuredItemId": "02ixx0000004l5sAAA",
      "insurancePolicyCoverageId": "0cvxx000000AbCdEfG",
      "attributes": [
        {
          "apiName": "DamageSeverity",
          "value": "Severe"
        }
      ],
      "additionalFields": {
        "RepairEstimate": 1575.50,
        "IsDrivable": false
      },
      "relatedObjects": [
          {
            "relatedRecordId": "500xx000000OpQrStU",
            "relatedRecordObjName": "Police_Report__c"
          }
        ],
      "participantInstanceKey": "participant_driver_1"
    }
  ],
  "errors": []
}
```

|Name|Type|Description|Filter Group and Version|Available Version|
|----|----|-----------|------------------------|-----------------|
|`accountId`|String|ID of the account that's associated with the claim.|Big, 65.0|65.0|
|`attributes`|[Claim Attribute []](connect-responses-claim-attribute-output.md)|Attributes of the claim product.|Big, 65.0|65.0|
|`claimId`|String|ID of the claim.|Big, 65.0|65.0|
|`claimLossDate`|String|Date when the loss occurred.<br/>This parameter doesn't show the time of incident.|Big, 66.0|66.0|
|`claimReason`|String|Reason for the claim.|Big, 65.0|65.0|
|`claimReasonType`|String|Category that the claim reason belongs to.|Big, 65.0|65.0|
|`claimType`|String|Type of the claim.|Big, 65.0|65.0|
|`contextId`|String|ID of the context.|Big, 65.0|65.0|
|`errors`|[Error Detail []](connect-responses-error-details.md)|List of errors, including detailed information about each error.|Big, 65.0|65.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Big, 68.0|68.0|
|`insurancePolicyId`|String|ID of the insurance policy on which the claim is raised.|Big, 65.0|65.0|
|`items`|[Claim Item []](connect-responses-claim-item-output.md)|Details of the claim items.|Big, 65.0|65.0|
|`lossDate`|Date|Date and time when the loss occurred.|Big, 65.0|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Big, 68.0|68.0|
|`lossType`|String|Type of loss for which the claim is initiated.|Big, 65.0|65.0|
|`name`|String|Name of the claim.|Big, 65.0|65.0|
|`participants`|[Claim Participant []](connect-responses-claim-participant-output.md)|Details of the claim participants.|Big, 65.0|65.0|
|`productCode`|String|Product code of the claim product.|Big, 65.0|65.0|


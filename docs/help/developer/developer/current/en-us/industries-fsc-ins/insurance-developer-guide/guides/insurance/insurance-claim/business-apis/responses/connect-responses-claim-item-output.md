---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d152c78db233281aa759eaf0a0b1447b45bf8f201c999c50fbe1c11f1a9a498
title: Claim Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-claim-item-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-claim-item-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 758df60f7cd2254ee0e821e0b508720087d57daee9d3705931dd4bb9d503982b
products:
  - Insurance
---

# Claim Item

Output representation for the details of a claim item.

## JSON Example


```nolang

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
        "RepairEstimate": 1575.5,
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
```

|Name|Type|Description|Filter Group and Version|Available Version|
|----|----|-----------|------------------------|-----------------|
|`additionalFields`|Object|Additional standard or custom fields that are used to create claim items.|Big, 65.0|65.0|
|`attributes`|[Claim Attribute []](connect-responses-claim-attribute-output.md)|Attributes of the claim item.|Big, 65.0|65.0|
|`category`|String|Category of the claim item.|Big, 65.0|65.0|
|`id`|String|ID of the claim item.|Big, 65.0|65.0|
|`instanceKey`|String|Unique identifier of the claim item.|Big, 65.0|65.0|
|`insurance​Policy​CoverageId`|String|ID of the specific policy coverage that applies to the claim item.|Big, 65.0|65.0|
|`insuredItemId`|String|ID of the insured item.|Big, 65.0|65.0|
|`name`|String|The name of the claim item.|Big, 65.0|65.0|
|`participant​InstanceKey`|String|Unique identifier that's used to link a claim item to a specific participant.|Big, 65.0|65.0|
|`productCode`|String|Product code of the claim product.|Big, 65.0|65.0|
|`relatedObjects`|[Claim Related Object []](connect-responses-claim-related-object-output.md)|Related claim item records.|Big, 65.0|65.0|


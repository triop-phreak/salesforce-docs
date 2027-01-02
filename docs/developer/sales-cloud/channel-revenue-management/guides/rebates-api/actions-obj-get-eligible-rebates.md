---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c323df41a265e1812f58e43b95e2d98c5f9a83e02ed4662c995add816b838661
title: Get Eligible Program Rebate Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/actions-obj-get-eligible-rebates.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/actions-obj-get-eligible-rebates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58c9e3b5d8d22161e3b8e71a57264a03c633ce96f4b9a55925f61ec22f46f861
products:
  - Sales Cloud
---

# Get Eligible Program Rebate Types

Retrieve the eligible program rebate types for a mapped object.

For more information about how to use the `getEligibleProgramRebateTypes` action in Flow Builder, see [Configure the Output Parameter for the Get Eligible Program Rebate Types Flow Action in Flow Builder](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_add_output_variable.htm&type=5) in Salesforce Help.

This object is available in API version 52.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/getEligibleProgramRebateTypes`

Where `XX.X` is the latest API version.

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`appliedRebateTypesLimit`|integer|The maximum number of search results to be returned for the applied rebate types. The input value is passed through to the output parameter.<br/>This field is available in API version 54.0 and later.|
|`appliedRebateTypesOffset​Input`|integer|The input offset for the applied rebate types search results plus the number of applied rebates types processed. Used to process applied rebate types in a loop. When all applied rebate types have been processed, zero is returned.<br/>This field is available in API version 54.0 and later.|
|`limit`|integer|The maximum number of search results to be returned for the eligible rebate types.|
|`measureTypeFilter`|array|Filters the eligible rebate types by the specified measure type.|
|`offset`|integer|The offset for the eligible rebate types search results. The offset parameter specifies the end of the last batch retrieved. For example, to retrieve 100 rebate types at a time: <ul><li>Request the first 100 with an offset of 0.</li><li>Request the second 100 with an offset of 100.</li><li>Request the third 100 with an offset of 200.</li></ul>|
|`queryOnlyIntegrableProgram​​​RebateTypes`|boolean|Indicates whether only integrable program rebate types must be queried.|
|`referenceObjectIds`|array|Required. The list of IDs of the mapped object for which to get the eligible rebate types.|
|`searchByRebateTypeName`|string|Searches the eligible rebate types by the specified name.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`resultantRebateTypes`|string|The list of eligible and applied rebate type IDs for the mapped object. Use with API calls.|
|`resultantRebateTypes​ForFlow`|string|The list of eligible and applied rebate type IDs for the mapped object. Use with Flow Builder. This field is available in API version 54.0 and later.|

## Usage

**JSON Sample Request**

```nolang
{
   "inputs":[{
      "referenceObjectIds":["0lcxx00004000002AAA","0lcxx00004000002AAB"],
      "queryOnlyIntegratableProgramRebateTypes": true,
      "limit": 10,
      "offset": 5
   }]
}
```

**JSON Sample Response**

```nolang
{  
   resultantRebateTypes: {
      "isSuccess":true,
      "programRebateTypeIDs":[
          {ReferenceObjectID: "0lcxx00004000002AAA", eligibleRebateTypes: [0lcxx00004000003AAA,0lcxx00004000003AAB], appliedRebateTypes: [0lcxx00004000004AAA,0lcxx00004000004AAB]},
          {ReferenceObjectID: "0lcxx00004000002AAB", eligibleRebateTypes: [0lcxx00004000003AAC,0lcxx00004000003AAD], appliedRebateTypes: [0lcxx00004000005AAA,0lcxx00004000005AAB]}
      ],
      "limit": 10,
      "offset": 13,
      "appliedRebateTypesLimit": 5,
      "appliedRebateTypesOffset" 9,
      "errors":null
   },
   resultantRebateTypesV2:{
      "isSuccess":true,
      "programRebateTypeIDs":[
          {ReferenceObjectID: "0lcxx00004000002AAA", eligibleRebateTypes: [0lcxx00004000003AAA,0lcxx00004000003AAB], appliedRebateTypes: [0lcxx00004000004AAA,0lcxx00004000004AAB]},
          {ReferenceObjectID: "0lcxx00004000002AAB", eligibleRebateTypes: [0lcxx00004000003AAC,0lcxx00004000003AAD], appliedRebateTypes: [0lcxx00004000005AAA,0lcxx00004000005AAB]}
      ],
      "limit": 10,
      "offset": 13,
      "appliedRebateTypesLimit": 5,
      "appliedRebateTypesOffset": 9,
      "errors":null
   }
}
```


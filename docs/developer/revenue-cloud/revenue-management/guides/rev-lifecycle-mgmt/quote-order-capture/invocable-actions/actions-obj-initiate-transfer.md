---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c57a4c871679546299834747126aaca689c3364fac0cc8479bb4b1b504017fff
title: Initiate Transfer Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/invocable-actions/actions-obj-initiate-transfer.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-initiate-transfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a7478ea03b1055a8139649922a17fb644652fa06d895aeae684f784e97a218a
products:
  - Revenue Cloud
---

# Initiate Transfer Action

Transfer an asset or multiple assets from one account to another.

Keep these considerations in mind when you use this invocable action.

-   This action generates 2 quotes or 2 orders.
-   One transaction is considered the source, which is used to calculate the reduction amount of the transfer. The other transaction is the target, which is used to calculate the new amount on the target account.
-   The quantity on the source is negative, which reduces the existing asset's quantity. The quantity on the target is positive, which creates a new asset on the target account.
-   You can change the quantity on the source or the target, but the quantities must be equal and opposite. For example, the source quote line can have a quantity value as `-5`, and the target quote line can have a quantity value `5`. If you change the source value to `-10`, you must update the target value to `10`. You must update quotes or orders manually.
-   The transfer is complete after the orders are assetized.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/initiateTransfer`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`outputRecordType`|string|Required. Specifies either a quote or order record type that’s being transferred.|
|`shouldSkipPricing`|boolean|Indicates whether to skip pricing at the time of asset transfer ( `true` ) or not ( `false` ).|
|`targetAccountId`|string|Required. The ID of the target account where the asset is transferred.|
|`targetContractId`|string|The ID of the target contract that’s associated with the asset that’s being transferred.|
|`transferDate`|datetime|Required. The date of the asset transfer.|
|`transferRecords`|Apex-defined|Required. A collection of Apex `connectapi__TransferRecordInputRepresentation` records that contain details about the assets to be transferred. See [ConnectApi.TransferRecordInputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-transfer-record.md).|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`assetTransferSourceId`|id|The ID of the quote or order that’s related to the source account used to start the transfer.|
|`assetTransferTargetId`|id|The ID of the quote or order that’s related to the target account used to start the transfer.|
|`requestIdentifier`|id|The request ID can be used to track the async request.|

## Example

**POST**

Here's a sample input to call this invocable action.


```nolang
{
  "inputs": [
    {
      "transferRecords": [
        {
          "assetId": "02ixx0000004HZbAAM",
          "transferQuantity": 1
        }
      ],
      "transferDate": "2025-10-21T00:00:00.000Z",
      "targetAccountId": "001xx000003GbeXAAS",
      "targetContractId": "800DU0000000lZlYAI",
      "outputRecordType": "Quote"
    }
  ]
}
```

Here's a sample input to call this invocable action from Apex code.


```nolang
ConnectApi.TransferRecordInputRepresentation transferRecord = new ConnectApi.TransferRecordInputRepresentation();
transferRecord.assetId = '02ixx0000004HHjAAM';
transferRecord.transferQuantity = 1;
List<ConnectApi.TransferRecordInputRepresentation> transferRecords = new List<ConnectApi.TransferRecordInputRepresentation>();
transferRecords.add(transferRecord);

Invocable.Action action = Invocable.Action.createStandardAction('initiateTransfer');
action.setInvocationParameter('transferRecords', transferRecords);
action.setInvocationParameter('targetAccountId', '001xx000003GYiHAAW');
action.setInvocationParameter('transferDate', '2025-03-01T00:00:00.000Z');
action.setInvocationParameter('outputRecordType', 'Quote');
List<Invocable.Action.Result> results = action.invoke();
System.assertEquals(true, results[0].isSuccess());
Assert.isNotNull(results[0].getOutputParameters().get('assetTransferSourceId'));
```

Here's a sample response when you call this action.


```nolang
[
  {
    "actionName": "initiateTransfer",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "assetTransferSourceId": "0Q0DU0000006SYF0A2",
      "assetTransferTargetId": "0Q0DU0000006SYE0A2"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```


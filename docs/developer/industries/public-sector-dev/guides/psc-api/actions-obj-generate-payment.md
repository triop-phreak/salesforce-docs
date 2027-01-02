---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a2d80bef886f211bbfb356cfba92f4efb19d6df289950194ec20518c830df00
title: Generate Payment Instructions Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/actions-obj-generate-payment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-generate-payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 084fcddbb0180c51d150f6b1c42e9efb767a59816df326c5f1582f5431c69e36
products:
  - Public Sector
---

# Generate Payment Instructions Action

Generates payment instructions, based on source record IDs. Supports claims, payment requests, and benefit disbursements as source records.

This action is available in API version 67.0 and later.

## Special Access Rules

To access the Generate Payment Instructions action, there are required org settings and permission set licenses. For details, see [Outbound Payment Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_outbound_payments_prerequisites.htm).

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/generatePaymentInstruction`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: GET, POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`customValues`|Apex-defined variable|Required.<br/>The custom field values to apply to the payment instruction.|
|`paymentInstrumentId`|string|The ID of the associated payment instrument record.|
|`recordId`|ID|Required.<br/>ID of the source record. Source records can be claims, payment requests, or benefit disbursements.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`errorMessage`|string|If payment instruction record creation fails, an error message displays. If record creation succeeds, this field is null.|
|`paymentInstructionId`|string|The ID of the payment instruction record.|
|`successStatus`|string|The status indicating the successful creation of payment instruction.|

## Example

**GET**

This example shows how to get the details of the Generate Payment Instructions action type.


```nolang
curl --include --request GET \
--header 'Authorization: Bearer 00DR...xyz' \
--header 'Content-Type: application/json' \
"https://instance.salesforce.com/services/data/v67.0/actions/standard/generatePaymentInstructions"

```

**POST**

Here’s a request for the Generate Payment Instructions action.


```nolang
{
  "inputs": [
    {
      "recordId": "a1X5f00000ABC123",
      "paymentInstrumentId": "9pixx0000000001AAA",
      "customValues": {
        "values": [
          {
            "fieldApiName": "priority__c",
            "value": "High"
          },
          {
            "fieldApiName": "status__c",
            "value": "Complete"
          }
 ]
      }
    }
  ]
}    

```

Here’s a response for the Generate Payment Instructions action.


```nolang
[
    {
        "actionName": "generatePaymentInstructions",
        "errors": null,
        "invocationId": null,
        "isSuccess": true,
        "outcome": null,
        "outputValues": {
            "paymentInstructionId": "1k2SG000001xWw9YAE"
        },
        "sortOrder": -1,
        "version": 1
    }
]

```


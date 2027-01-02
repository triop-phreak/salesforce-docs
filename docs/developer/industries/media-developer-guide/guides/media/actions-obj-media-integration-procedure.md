---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4e35413a733fd5f2696a42a44773f0735e562dd201b1d60e3ec3ee7aa87fb1d
title: Media Integration Procedure Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/actions-obj-media-integration-procedure.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/actions-obj-media-integration-procedure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ba63a0d27cadbd0f4d2f235b71085d273d0f7cc6bdf7d26254e879f3a5b7ac9
products:
  - Media
---

# Media Integration Procedure Action

Call an Integration Procedure from a Salesforce Flow to process media content.

This action is available in API version 61.0 and later.

## Special Access Rules

To access this action, ensure that you have the Media Cloud Base user permission set enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v`68.0`/actions/custom/apex/vlocity_cmt__MediaIntegrationProcedureInvocable`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

The input list can contain multiple key-value pairs as needed while you invoke the Integration Procedure.

Ensure that the `procedure​APIName` follows the `Type_SubType` format.

|Input|Type|Description|
|-----|----|-----------|
|`input`|string|Required. Specifies a list of key-value pairs passed to the Integration Procedure.|
|`procedure​APIName`|string|Required. Specifies the name of the Integration Procedure to execute. The default format is `Type_SubType`. For example, `sfiAds_ProcessOrderActivation`.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`output`|string|The output returned by the Integration Procedure. The output of this action depends on the input Integration Procedure.|

## Usage

**JSON Sample Request**


```nolang
{
  "inputs": [
    {
      "procedureAPIName": "sfiAds_ProcessOrderActivation",
      "input": [
        {
          "key": "orderIds",
          "value": "801Hu000003g4J9IAI"
        }
      ]
    }
  ]
}
```

**note:** The `procedure​APIName` must match the name of an existing Integration Procedure in your org.

In a real scenario, replace the valid key value pairs from your Salesforce org.

**JSON Sample Response**


```nolang
[
  {
    "actionName": "vlocity_cmt__MediaIntegrationProcedureInvocable",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outputValues": {
      "output": "{\"Quote_2\":[{\"UpsertSuccess\":true,\"Status\":\"Modified\",\"OpportunityId\":\"006Hu00001atbpBIAQ\",\"Id\":\"0Q0Hu000007qUxVKAU\"},{\"UpsertSuccess\":true,\"Status\":\"Modified\",\"OpportunityId\":\"006Hu00001atbpBIAQ\",\"Id\":\"0Q0Hu000007qUjzKAE\"},{\"UpsertSuccess\":true,\"Status\":\"Modified\",\"OpportunityId\":\"006Hu00001atbpBIAQ\",\"Id\":\"0Q0Hu000007qUqzKAE\"},{\"UpsertSuccess\":true,\"Status\":\"Modified\",\"OpportunityId\":\"006Hu00001atbpBIAQ\",\"Id\":\"0Q0Hu000007qUxSKAU\"}],\"Opportunity_1\":[{\"UpsertSuccess\":true,\"SyncedQuoteId\":\"0Q0Hu000007qXUfKAM\",\"Id\":\"006Hu00001atbpBIAQ\"}],\"error\":\"OK\",\"responseType\":\"SObject\"}"
    },
    "sortOrder": 0,
    "version": 1
  }
]
```

**See Also**  


-   [*Salesforce Help*: Integration Procedure Invocation from Salesforce Flow](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_invocation_from_salesforce_flow_55876.htm&type=5)


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff1272732546ae6870c7e61bbd5ccbb93a1c5d59040f2b1de1d8b8512ee28940
title: Create Contact in Billing System Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-create-contact-in-billing-system.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-contact-in-billing-system.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f900a7efa53d117eed901797d93559a6e980d4f6d0ef907ae199800e55e6de9
products:
  - Energy and Utilities
---

# Create Contact in Billing System Action

Create a contact/customer record in an external billing system and return the external customer ID.

This action is available in API version 60.0 and later.

## Special Access Rules

The Create Contact in Billing System action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud. The org must have an external billing system integration configured.

## Supported REST HTTP Methods

**URI:** `/services/data/v60.0/actions/standard/createContactInBillingSystem`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contactId`|string|Required.<br/> ID of the Salesforce contact record to create in the external billing system.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`externalCustomerId`|string|ID of the customer record created in the external billing system.|

## Example

- POST

    - : This sample request is for the Create Contact in Billing System action.

      
      ```nolang
      {
        "inputs": [
          {
            "contactId": "003xx000004TmniAAC"
          }
        ]
      }
      ```

      This sample response is for the Create Contact in Billing System action.

      
      ```nolang
      [
        {
          "actionName": "createContactInBillingSystem",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "externalCustomerId": "CUST-100234"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```


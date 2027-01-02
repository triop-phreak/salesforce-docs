---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 813ef8ca1125d34bd6dfc8f92898ae9287a43c0d0271dfb55d9bfaf6d68027cc
title: Create Customer Account Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-create-customer-account.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-customer-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0f82b96b36593e6c0901b6d3ae3c0c8dc558a7ad1d48f546e0938cc47d49c34
products:
  - Energy and Utilities
---

# Create Customer Account Action

Create a customer account for tariff comparison enrollment as a Person Account or a Business Account with a Contact, based on org settings.

This action is available in API version 68.0 and later.

## Special Access Rules

The Create Customer Account action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/createCustomerAccount`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`firstName`|string|Required.<br/> The first name of the customer.|
|`lastName`|string|Required.<br/> The last name of the customer.|
|`emailAddress`|string|Optional.<br/> The email address of the customer.|
|`phoneNumber`|string|Required.<br/> The phone number of the customer.|
|`isPersonAccount`|boolean|Required.<br/> Indicates whether to create a Person Account instead of a Business Account with a Contact. The default value is `false`.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`accountId`|string|The ID of the account record created for tariff comparison enrollment.|
|`contactId`|string|The ID of the contact associated with the created account. For Person Accounts, this is the person contact ID. For Business Accounts, this is the contact ID.|
|`isPersonAccountCreated`|boolean|Indicates whether a Person Account was created. When `false`, a Business Account with a Contact was created instead.|

## Example

- POST

    - : This sample request is for the Create Customer Account action.

      
      ```nolang
      {
        "inputs": [
          {
            "firstName": "Alex",
            "lastName": "Rivera",
            "emailAddress": "alex.rivera@example.com",
            "phoneNumber": "415-555-0100",
            "isPersonAccount": true
          }
        ]
      }
      ```

      This sample response is for the Create Customer Account action.

      
      ```nolang
      [
        {
          "actionName": "createCustomerAccount",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "accountId": "001xx000003GHijAAG",
            "contactId": "003xx000004DKlmAAE",
            "isPersonAccountCreated": true
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```


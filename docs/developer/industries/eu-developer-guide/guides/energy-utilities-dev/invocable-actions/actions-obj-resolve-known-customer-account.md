---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa8217f776af4c1547f7b8199f78a46a6b23e58a8e46b5df4c62dc6f9eff1e61
title: Resolve Known Customer Account Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/actions-obj-resolve-known-customer-account.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-resolve-known-customer-account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef87ac923a3d265b15214803978aad102c469a56506b136e42e98a834377349f
products:
  - Energy and Utilities
---

# Resolve Known Customer Account Action

Resolve contact details for a known customer account. For Person Accounts, returns the email address, phone number, full name, and person contact ID from the account record.

This action is available in API version 68.0 and later.

## Special Access Rules

The Resolve Known Customer Account action is available in Enterprise and Unlimited Editions with Energy and Utilities Cloud.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/resolveKnownCustomerAccount`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|string|Required.<br/> The ID of the account record to resolve contact details for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isPersonAccount`|boolean|Indicates whether the resolved account is a Person Account.|
|`emailAddress`|string|The email address of the customer.|
|`phoneNumber`|string|The phone number of the customer.|
|`fullName`|string|The full name of the customer, made up of the first name and last name.|
|`personContactId`|string|The ID of the person contact record associated with the Person Account.|

## Example

- POST

    - : This sample request is for the Resolve Known Customer Account action.

      
      ```nolang
      {
        "inputs": [
          {
            "accountId": "001xx000003GHijAAG"
          }
        ]
      }
      ```

      This sample response is for the Resolve Known Customer Account action.

      
      ```nolang
      [
        {
          "actionName": "resolveKnownCustomerAccount",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "isPersonAccount": true,
            "emailAddress": "alex.rivera@example.com",
            "phoneNumber": "415-555-0100",
            "fullName": "Alex Rivera",
            "personContactId": "003xx000004DKlmAAE"
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```


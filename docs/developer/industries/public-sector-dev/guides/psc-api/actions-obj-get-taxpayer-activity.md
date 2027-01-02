---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea436e1131d5428f456baa7b01c60fb74b9c78789308b28849f50fde1fa3671b
title: Get Taxpayer Profile Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/actions-obj-get-taxpayer-activity.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-get-taxpayer-activity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09df9052239c06caff704a9cdd4a1eb0686a11b26fac9c4f827a6839095b1398
products:
  - Public Sector
---

# Get Taxpayer Profile Action

Returns the logged-in taxpayer's display name and the tax years that have filings.

This action is available in API version 68.0 and later.

The logged-in user determines the taxpayer. The response fields match [Tax Revenue Profile](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/responses/connect-responses-tax-revenue-profile.md). For the Connect REST resource the taxpayer portal uses, see [Tax Revenue Profile (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-tax-revenue-profile.md).

## Special Access Rules

Tax and Revenue Management is turned on, and the caller has the Tax and Revenue permissions for the portal user or the internal user. For setup, see [Set Up Tax and Revenue](https://help.salesforce.com/s/articleView?id=ind.aps_tr_set_up_tax_and_revenue.htm&type=5).

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getTaxpayerProfile`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: GET, POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

This action has no input parameters.

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`displayName`|string|The taxpayer's display name.|
|`availableTaxYears`|string[]|The tax years for which filings exist, in descending order. This value is `taxAccount.availableTaxYears` on the Connect response.|

## Example

**GET**

This example shows how to get the details of the Get Taxpayer Profile action type.


```nolang
curl --include --request GET \
--header 'Authorization: Bearer 00DR...xyz' \
--header 'Content-Type: application/json' \
"https://instance.salesforce.com/services/data/v68.0/actions/standard/getTaxpayerProfile"

```

**POST**

Here’s a request for the Get Taxpayer Profile action.


```nolang
{
  "inputs": [
    {}
  ]
}
```

Here’s a response for the Get Taxpayer Profile action.


```nolang
[
  {
    "actionName": "getTaxpayerProfile",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "displayName": "Alex Taxpayer",
      "availableTaxYears": ["2025", "2024"]
    },
    "sortOrder": -1,
    "version": 1
  }
]
```


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c1f5b12e0433bc30b7423737c02c535a67aabd3f3100e7874afce97a873e55b
title: Binding Object Grant Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-binding-object-grant-detail-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-binding-object-grant-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae021974858720763fbef3b9a3b251afd0a88f7f265bbd7397b6be8ee19cf6b7
products:
  - Revenue Cloud
---

# Binding Object Grant Detail

Output representation of the details of usage resource grants for a specified binding object.

## JSON Example

This example includes the details of usage resource grants for a specified binding object.


```nolang
{
  "bindingObjectGrantDetail": [
    {
      "effectiveEndDate": "Sat Oct 04 23:59:59 GMT 2025",
      "effectiveStartDate": "Fri Sep 05 00:00:00 GMT 2025",
      "grantType": "Grant",
      "id": "1B0SB0000000Eiv0AE",
      "product": {
        "id": "01tSB000006XMtqYAG"
      },
      "quantity": 100,
      "record": {
        "id": "02iSB000000IoETYA0"
      },
      "unitOfMeasure": {
        "id": "0hESB0000003yfp2AA"
      },
      "usageRefreshPolicy": {
        "id": "1BYSB0000001lOH4AY",
        "negotiable": null
      },
      "usageRolloverPolicy": {
        "id": "1BVSB000000A1xJ4AS",
        "negotiable": null
      },
      "validityPeriodTerm": 1,
      "validityPeriodUnit": "Month"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`effective​EndDate`|String|Effective end date for the asset lifecycle.|Big, 65.0|65.0|
|`effective​StartDate`|String|Effective start date for the asset lifecycle.|Big, 65.0|65.0|
|`grantType`|String|Type of usage resource grant.|Big, 65.0|65.0|
|`id`|String|ID of the `Transaction Usage Entitlement` record responsible for the grant.|Big, 65.0|65.0|
|`product`|[Lookup Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-lookup-detail-output.md)|Details of the product.|Big, 65.0|65.0|
|`quantity`|Double|Quantity of the binding object usage resource grant.|Big, 65.0|65.0|
|`record`|[Lookup Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-lookup-detail-output.md)|ID of the asset.|Big, 65.0|65.0|
|`unitOf​Measure`|[Lookup Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-lookup-detail-output.md)|unit of measure of the usage resource.|Big, 65.0|65.0|
|`usageRefresh​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|ID of the usage grant refresh policy.|Big, 65.0|65.0|
|`usageRollover​Policy`|[Policy Detail](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-policy-detail-output.md)|ID of the usage grant rollover policy.|Big, 65.0|65.0|
|`validityPeriod​Term`|Double|Validity period term of the usage resource grant.|Big, 65.0|65.0|
|`validityPeriod​Unit`|String|Validity period unit of the usage resource grant.|Big, 65.0|65.0|


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b4c35fb18f4401249a4f794c37b9697fac95cc72e724da55b3624f5af765f3b
title: Create Product Schedules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-opportunitylineitemschedules-put.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-opportunitylineitemschedules-put.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fce6644522390c47ee7d2a518197dec1454968e30d4c1e60e4e13cfbe9aa4030
products:
  - Salesforce Platform
---

# Create Product Schedules

Establish or reestablish a product schedule with multiple installments for an opportunity product. This resource is available in REST API version 43.0 and later. In API version 46.0 and later, established and re-established schedules support custom fields, validation rules, and Apex triggers.

## Syntax

**URI:** `/services/data/vXX.X/sobjects/OpportunityLineItem/OpportunityLineItemId/OpportunityLineItemSchedules`

**Formats:** JSON, XML

**HTTP methods:** PUT

**Authentication:** `Authorization: Bearer token`

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`type`|The type of the schedule. Required when establishing OpportunityLineItemSchedules. Valid values include `Quantity`, `Revenue`, or `Both`.|
|`quantity`|The total number of units to be repeated or divided in a quantity schedule. Must be an integer other than 0.|
|`quantityScheduleType`|The type of the quantity schedule, if the product has one. Valid values are `Divide` or `Repeat`.|
|`quantityScheduleInstallmentPeriod`|If the product has a quantity schedule, the amount of time covered by the schedule. Valid values are `Daily`, `Weekly`, `Monthly`, `Quarterly`, or `Yearly`.|
|`quantityScheduleInstallmentsNumber`|If the product has a quantity schedule, the number of installments. Can be an integer from 1 to 150.|
|`quantityScheduleStartDate`|The date the quantity schedule starts. Format is YYYY-MM-DD.|
|`revenue`|The amount of revenue to be repeated or divided.|
|`revenueScheduleType`|The type of the revenue schedule, if the product has one. Valid values are `Divide` or `Repeat`.|
|`revenueScheduleInstallmentPeriod`|If the product has a revenue schedule, the amount of time covered by the schedule. Valid values are `Daily`, `Weekly`, `Monthly`, `Quarterly`, or `Yearly`.|
|`revenueScheduleInstallmentsNumber`|If the product has a revenue schedule, the number of installments. Can be an integer from 1 to 150.|
|`revenueScheduleStartDate`|The date the revenue schedule starts. Format is YYYY-MM-DD.|

## Examples

**Establish both quantity and revenue schedules for an opportunity product.**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/OpportunityLineItem/00kR0000001WJJAIA4/OpportunityLineItemSchedules -H "Authorization: Bearer token"
```

**JSON Request body**

```nolang
{
"type": "Both",
"quantity": 100,
"quantityScheduleType": "Repeat",
"quantityScheduleInstallmentPeriod": "Monthly",
"quantityScheduleInstallmentsNumber": 12,
"quantityScheduleStartDate": "2018-09-15",
"revenue": 100,
"revenueScheduleType": "Repeat",
"revenueScheduleInstallmentPeriod": "Monthly",
"revenueScheduleInstallmentsNumber": 12,
"revenueScheduleStartDate": "2018-09-15"
}
```

**Establish a revenue schedule only for an opportunity product.**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/OpportunityLineItem/00kR0000001WJJAIA4/OpportunityLineItemSchedules -H "Authorization: Bearer token"
```

**JSON Request body**

```nolang
{
"type": “Revenue”,
"revenue": 100,
"revenueScheduleType": “Divide”,
"revenueScheduleInstallmentPeriod": “Quarterly”,
"revenueScheduleInstallmentsNumber": 10,
"revenueScheduleStartDate": "2018-09-15"
}
```

**Establish a quantity schedule only for an opportunity product.**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/OpportunityLineItem/00kR0000001WJJAIA4/OpportunityLineItemSchedules -H "Authorization: Bearer token"
```

**JSON Request body**

```nolang
{
"type": “Quantity”,
"quantity": 10,
"quantityScheduleType": "Repeat",
"quantityScheduleInstallmentPeriod": “Daily”,
"quantityScheduleInstallmentsNumber": 150,
"quantityScheduleStartDate": "2020-09-15",
}
```


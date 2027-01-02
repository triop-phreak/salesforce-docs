---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4de4c916e49bcf58ae13436e0b35ea56089efc60782225f65435ae3455f72979
title: Required Tax Integration Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-tax-required-fields.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-tax-required-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fd6f51432b74c67ffcdfb09275c83ac996e1dd44cdfcfa56fc466939839b564
products:
  - Salesforce Billing
---

# Required Tax Integration Fields

All tax integration records require several Salesforce Billing fields to communicate with tax engines, regardless of tax engine type. Certain tax engines also require fields not mentioned here.

|Required Editions|
|-----------------|
|Available in: All Salesforce Billing Editions|

## Tax Integration Fields

If you need more fields to hold other information regarding your tax engine, add them on the tax integration object.

|Label|API Name|Notes|
|-----|--------|-----|
|Active|blng__Active__c|If this field is inactive, tax treatments won’t list this integration as a possible value for their Tax Integration field.|
|Default|blng__Default__c|Salesforce Billing uses the default tax integration for all tax calculations in your Salesforce Billing org. You can have only one default tax integration at once.|
|Tax Engine|blng__TaxEngine__c|Declares the type of tax engine that Salesforce Billing uses for tax calculation. Standard and Avalara AvaTax are available by default. If you’re using a different tax engine, add it as a picklist value.|


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32a7fa8441ffe96813403c580e0615c56b35c4a43b9e91b0a7f8aac99c5e0b49
title: Billing Fields on Consumption Schedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/standard-objects/blng-fields-on-consumptionschedule.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-fields-on-consumptionschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c64bad6ec330e9cced32a018b93cd8b30463ce01726442610e5fa94538bc4c83
products:
  - Salesforce Billing
---

# Billing Fields on Consumption Schedule

Standard and custom fields extend the standard Consumption Schedule object for use in Billing to represent information about consumption schedules.

## `blng__BillingRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This rule is used to invoice usage summaries related to the consumption schedule.

This field is a relationship field.

**Relationship Name:** blng__BillingRule__r

**Relationship Type:** Lookup

**Refers To:** blng__BillingRule__r

## `blng__RevenueRecognitionRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This rule is used to recognize the revenue of usage summaries based on the summary's related revenue recognition rule.

This field is a relationship field.

**Relationship Name:** blng__RevenueRecognitionRule__r

**Relationship Type:** Lookup

**Refers To:** blng__RevenueRecognitionRule__r

## `blng__TaxRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This rule is used to tax usage summary invoice lines based on the summary's related tax rule.

This field is a relationship field.

**Relationship Name:** blng__TaxRule__r

**Relationship Type:** Lookup

**Refers To:** blng__TaxRule__r

**See Also**  


-   [*Object Reference for the Salesforce Platform*: ConsumptionSchedule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_consumption_schedule.htm)


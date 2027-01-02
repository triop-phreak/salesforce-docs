---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f360eafff923469aee1b027a43bff8a5b94cd01a538f50a0a5d8f20737ca77
title: Billing Fields on Product2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/standard-objects/blng-fields-on-product.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-fields-on-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00d9fcaa0decfbf16f6ea111c0fd24df0e2f4a985863ba9537a4da3b5299579e
products:
  - Salesforce Billing
---

# Billing Fields on Product2

Standard and custom fields extend the standard Product2 object for use in Billing to represent information about products.

## `blng__BillingRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This rule is used to invoice usage summaries related to the product.

This field is a relationship field.

**Relationship Name:** blng__BillingRule__r

**Relationship Type:** Lookup

**Refers To:** blng__BillingRule__c

## `blng__RevenueRecognitionRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This rule is used to recognize the revenue of usage summaries based on the summary's related revenue recognition rule.

This field is a relationship field.

**Relationship Name:** blng__RevenueRecognitionRule__r

**Relationship Type:** Lookup

**Refers To:** blng__RevenueRecognitionRule__c

## `blng__TaxRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This rule is used to tax usage summary invoice lines based on the summary's related tax rule.

This field is a relationship field.

**Relationship Name:** blng__TaxRule__r

**Relationship Type:** Lookup

**Refers To:** blng__TaxRule__c

**See Also**  


-   [*Object Reference for the Salesforce Platform*: Product2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm)


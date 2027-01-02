---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c57f9a576369e096851c030b635f3ed1328b6733fe1c7b7093830176c3ba23b
title: Billing Fields on Finance Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/standard-objects/blng-fields-on-financetransaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-fields-on-financetransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a97291de8464668c4c9040238a3177b15b8b0bdd484a6fba38cac80ef427dc89
products:
  - Salesforce Billing
---

# Billing Fields on Finance Transaction

Standard and custom fields extend the standard Finance Transaction object for use in Billing to represent information about finance transactions.

## `blng__CreditGLAccount__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Credit General Ledger account related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__CreditGLAccount__r

**Relationship Type:** Lookup

**Refers To:** blng__GLAccount__c

## `blng__DebitGLAccount__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Debit General Ledger account related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__DebitGLAccount__r

**Relationship Type:** Lookup

**Refers To:** blng__GLAccount__c

## `blng__FinanceBook__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The finance book related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__FinanceBook__r

**Relationship Type:** Lookup

**Refers To:** blng__FinanceBook__c

## `blng__FinancePeriod__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The finance period related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__FinancePeriod__r

**Relationship Type:** Lookup

**Refers To:** blng__FinancePeriod__c

## `blng__GLRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The General Ledger (GL) rule used to determine the GL accounts for the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__GLRule__r

**Relationship Type:** Lookup

**Refers To:** blng__GLRule__c

## `blng__GLTreatment__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The General Ledger (GL) treatment used to determine the GL accounts for the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__GLTreatment__r

**Relationship Type:** Lookup

**Refers To:** blng__GLTreatment__c


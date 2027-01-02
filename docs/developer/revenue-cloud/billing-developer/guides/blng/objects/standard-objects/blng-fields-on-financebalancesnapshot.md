---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ba17e0ca9df17358f31bbfe9cdc6ab5da513e86cfd0dc918b64a0c4b48327fc
title: Billing Fields on Finance Balance Snapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/standard-objects/blng-fields-on-financebalancesnapshot.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-fields-on-financebalancesnapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89e91ca11914db6aa4e8567d6fa88e56eb986c4e492d9bfcbd7a7f5f6a7cf4f8
products:
  - Salesforce Billing
---

# Billing Fields on Finance Balance Snapshot

Standard and custom fields extend the standard Finance Balance Snapshot object for use in Billing to represent information about finance balance snapshots.

## `blng__CreditGLAccount__c`

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The Credit General Ledger account related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__CreditGLAccount__r

**Relationship Type:** Lookup

**Refers To:** blng__GLAccount__c

## `blng__DebitGLAccount__c`

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The Debit General Ledger account related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__DebitGLAccount__r

**Relationship Type:** Lookup

**Refers To:** blng__GLAccount__c

## `blng__FinanceBook__c`

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The finance book related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__FinanceBook__r

**Relationship Type:** Lookup

**Refers To:** blng__FinanceBook__c

## `blng__FinancePeriod__c`

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The finance period related to the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__FinancePeriod__r

**Relationship Type:** Lookup

**Refers To:** blng__FinancePeriod__c

## `blng__GLRule__c`

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The General Ledger (GL) rule used to determine the GL accounts for the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__GLRule__r

**Relationship Type:** Lookup

**Refers To:** blng__GLRule__c

## `blng__GLTreatment__c`

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The General Ledger (GL) treatment used to determine the GL accounts for the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__GLTreatment__r

**Relationship Type:** Lookup

**Refers To:** blng__GLTreatment__c


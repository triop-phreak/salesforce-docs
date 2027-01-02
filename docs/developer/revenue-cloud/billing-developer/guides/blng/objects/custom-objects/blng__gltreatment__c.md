---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 562840cd4ff6b73bd62cf1562ee005fecb41017ad41d36f963973423a6d94dd1
title: blng__GLTreatment__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__gltreatment__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__gltreatment__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a12a48b00447b493c1f90c8ae2ef68865bec43e5a9822b0f07b3239703b80ec4
products:
  - Salesforce Billing
---

# blng__GLTreatment__c

Represents the lookups to a credit General Ledger (GL) account and a debit GL account. These lookups establish a relationship between your transaction and your GL accounts.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the General Ledger (GL) treatment when multiple currencies are enabled.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a GL treatment record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed a GL treatment record. If this value is null, it’s possible that the user only accessed the GL treatment record or a related list view (`LastReferencedDate`), but not viewed the GL treatment record itself.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the GL treatment.

### `blng__Active__c`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. Indicates whether the GL treatment is active (`true`) or not (`false`). To deactivate the GL treatment, clear the `Active` checkbox. This setting won't affect past or existing transactions or assignments. The default value is `true`.

### `blng__CreditGLAccount__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The credit GL account transactions associated with the GL treatment.

This field is a relationship field.

**Relationship Name:** blng__CreditGLAccount__r

**Refers To:** blng__GLAccount__c

### `blng__DebitGLAccount__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The debit GL account transactions associated with the GL treatment.

This field is a relationship field.

**Relationship Name:** blng__DebitGLAccount__r

**Refers To:** blng__GLAccount__c

### `blng__GLLegalEntity__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity associated with the GL treatment.

This field is a relationship field.

**Relationship Name:** blng__GLLegalEntity__r

**Refers To:** blng__LegalEntity__c

### `blng__GLRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. Specifies how Salesforce Billing logs transactional data to the finance books. A GL rule includes a list of GL treatments.

This field is a relationship field.

**Relationship Name:** blng__GLRule__r

**Relationship Type:** Master-detail

**Refers To:** blng__GLRule__c (the master object)

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details or comments related to the GL treatment.

### `blng__UniqueId__c`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The unique identification number associated with the general ledger treatment record. This field is unique within your organization.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c401436ffc45ddadbc57cb6d270c01ea7108f2ef265fe1a33b863d4d55799ca9
title: Credit Tender DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-credittenderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-credittenderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71043e0a5b5d47ebc19c31b9536f8f749c6758eea3ee8d7904d3186531d3bdfb
products:
  - Data 360
---
# Credit Tender DMO

## Object Properties

**Object API Name:** `ssot__CreditTender__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PaymentMethodId** has a FOREIGNKEY relationship with the [Payment Method DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentmethoddmo-dmo.md) `Id` field.
- **CreditAssignmentAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreditAssignmentAccountId](#creditassignmentaccountid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreditAssignmentAccountId](#kq_creditassignmentaccountid)
- [KQ_Id](#kq_id)
- [KQ_PaymentMethodId](#kq_paymentmethodid)
- [PaymentMethodId](#paymentmethodid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreditAssignmentAccountId

- **Field API Name:** `ssot__CreditAssignmentAccountId__c`
- **Data Type:** TEXT
- **Description:** An Account which has accrued credit that can be used as a form of payment.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CreditTender record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreditAssignmentAccountId

- **Field API Name:** `KQ_CreditAssignmentAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreditAssignmentAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PaymentMethodId

- **Field API Name:** `KQ_PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentMethodId

### PaymentMethodId

- **Field API Name:** `ssot__PaymentMethodId__c`
- **Data Type:** TEXT
- **Description:** This relationship to the supertype entity allows joins in the schema deployed to the Customer Data Platform (CDP).

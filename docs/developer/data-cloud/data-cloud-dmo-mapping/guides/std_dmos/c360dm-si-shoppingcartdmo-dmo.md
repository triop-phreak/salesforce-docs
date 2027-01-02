---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf3f2c01e8ddf6ebc2e5781c47da18744ad58a39e5ffeb8096929907f6d0a2dd
title: Shopping Cart DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shoppingcartdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944cfaca799f98fd2e74466fa9a6342773f2aa50f0c9bb401b83a7d55139b2a3
products:
  - Data 360
---
# Shopping Cart DMO

## Object Properties

**Object API Name:** `ssot__ShoppingCart__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **BillToContactPointPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **BillToAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **WebStoreId** has a FOREIGNKEY relationship with the [Web Store DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webstoredmo-dmo.md) `Id` field.
- **ShipToContactPointPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ShipToAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AdjustedTotalProductAmount](#adjustedtotalproductamount)
- [BillToAccountId](#billtoaccountid)
- [BillToContactPointPhoneId](#billtocontactpointphoneid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BillToAccountId](#kq_billtoaccountid)
- [KQ_BillToContactPointPhoneId](#kq_billtocontactpointphoneid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [KQ_ShipToAccountId](#kq_shiptoaccountid)
- [KQ_ShipToContactPointPhoneId](#kq_shiptocontactpointphoneid)
- [KQ_WebStoreId](#kq_webstoreid)
- [PartyId](#partyid)
- [ShipToAccountId](#shiptoaccountid)
- [ShipToContactPointPhoneId](#shiptocontactpointphoneid)
- [ShoppingCartStatus](#shoppingcartstatus)
- [TotalProductAmount](#totalproductamount)
- [WebStoreId](#webstoreid)

### AdjustedTotalProductAmount

- **Field API Name:** `ssot__AdjustedTotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price of products in the order, taking into account adjustments.

### BillToAccountId

- **Field API Name:** `ssot__BillToAccountId__c`
- **Data Type:** TEXT
- **Description:** How the party want to interact with your enterprise. For example, have multiple billing or service accounts, can be hierarchical in nature and normally one particular business unit within the company owns the account.

### BillToContactPointPhoneId

- **Field API Name:** `ssot__BillToContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** Phone number for a party. For example, phone 123-4567.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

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
- **Description:** Required. A unique, system-generated identifier for this ShoppingCart record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BillToAccountId

- **Field API Name:** `KQ_BillToAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BillToAccountId

### KQ_BillToContactPointPhoneId

- **Field API Name:** `KQ_BillToContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BillToContactPointPhoneId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_ShipToAccountId

- **Field API Name:** `KQ_ShipToAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipToAccountId

### KQ_ShipToContactPointPhoneId

- **Field API Name:** `KQ_ShipToContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipToContactPointPhoneId

### KQ_WebStoreId

- **Field API Name:** `KQ_WebStoreId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WebStoreId

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to Party that created the shopping cart.

### ShipToAccountId

- **Field API Name:** `ssot__ShipToAccountId__c`
- **Data Type:** TEXT
- **Description:** How the party want to interact with your enterprise. For example, have multiple billing or service accounts, can be hierarchical in nature and normally one particular business unit within the company owns the account.

### ShipToContactPointPhoneId

- **Field API Name:** `ssot__ShipToContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** Phone number for a party. For example, phone 123-4567.

### ShoppingCartStatus

- **Field API Name:** `ssot__ShoppingCartStatus__c`
- **Data Type:** TEXT
- **Description:** The current state of the Shopping Cart. Valid values: Active, Abandoned, Recovered, and Complete.

### TotalProductAmount

- **Field API Name:** `ssot__TotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the price of products on the line item, not taking into account adjustments.

### WebStoreId

- **Field API Name:** `ssot__WebStoreId__c`
- **Data Type:** TEXT
- **Description:** A website by means of which goods, services, or software may be purchased or obtained.

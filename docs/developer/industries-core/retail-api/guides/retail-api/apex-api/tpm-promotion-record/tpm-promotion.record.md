---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8e1f8866b58532f52213f07e0da23ac8c7db98cd8536eb98af461528323bf16
title: Promotion.Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-promotion-record/tpm-promotion.record.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-promotion.record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 241963886f50d9ebe3a31c7d6ecb2ab09ae32fb5ed43bfdcdbd5cfad2e1fd573
products:
  - Consumer Goods
---

# Promotion.Record

This APEX class provides a wrapper to Promotion SObject Records. Each instance wraps an SObject Record related to the parent TPM_Promotion and provide methods to manipulate them in order to flag them for insertion or deletion. It also provides methods to extract the underlying SObject records so updates can be made.

## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
cgcloud.TPM_Promotion tpmPromotion;

// Append the object to create a wrapper
cgcloud.TPM_Promotion.Record myRecord = tpmPromotion.append(new MyRecord__c());

// Set field values using a Map
myRecord.setField(new Map<String, Object> {
    'IsNew' => true, // The record is new
    'IsDeleted' => false, // The record is not flagged for deletion
    'MyField1__c' => 'Hello',
    'MyField2__c' => 'World!'
});

// Extract the SObject
MyRecord__c rec = (MyRecord__c) myRecord.getRecord();

myRecord.isNew(); // true
myRecord.isDeleted(); // false
myRecord.getId(); // A temporary SFDC Id
rec.Field1__c; // 'Hello'
rec.Field2__c; // 'World!'
```

-   **[TPM_Promotion.Record Methods](#tpm_promotionrecord-methods)**  


## TPM_Promotion.Record Methods

The following are methods for `TPM_Promotion.Record`.

-   **[global Boolean isDeleted](#global-boolean-isdeleted)**  


    Indicates if the record is flagged for deletion or if it will be updated during save.

-   **[global Boolean isNew](#global-boolean-isnew)**  


    Indicates if the record is new or already exists in the database.

-   **[global Id getId](#global-id-getid)**  


    Returns the `temporary id` for the wrapped record. Promotion save process uses temporary id’s for records that are not still committed to the database.

-   **[global SObject getOriginalRecord](#global-sobject-getoriginalrecord)**  


    Returns the original SObject record as stored in the database. If the record is new, this method returns null.

-   **[global SObject getRecord](#global-sobject-getrecord)**  


    Returns the wrapped SObject record. The returned record field values can be updated.

-   **[global void setFields](#global-void-setfields)**  


    Sets the fields passed in the map as fields for the wrapped SObject record. The `IsNew `and` IsDeleted `fields will map to the is `New()` and is `Deleted()` methods. If a key in the map is not an SObject field, it will be ignored.

-   **[global void setIsDeleted](#global-void-setisdeleted)**  


    Sets the record to be deleted or to update the existing one.

-   **[global void setIsNew](#global-void-setisnew)**  


    Sets the record to be inserted as a new record or to update the existing one.


### global Boolean isDeleted

Indicates if the record is flagged for deletion or if it will be updated during save.

#### API Version

55

#### Signature

`global Boolean isDeleted()`

### global Boolean isNew

Indicates if the record is new or already exists in the database.

#### API Version

55

#### Signature

`global Boolean isNew()`

### global Id getId

Returns the `temporary id` for the wrapped record. Promotion save process uses temporary id’s for records that are not still committed to the database.

#### API Version

55

#### Signature

`global Id getId()`

### global SObject getOriginalRecord

Returns the original SObject record as stored in the database. If the record is new, this method returns null.

#### API Version

55

#### Signature

`global SObject getOriginalRecord()`

### global SObject getRecord

Returns the wrapped SObject record. The returned record field values can be updated.

#### API Version

55

#### Signature

`global SObject getRecord()`

#### Example


```nolang
cgcloud.TPM_Promotion.Record myRecord;

// Extract the SObject
MyRecord__c rec = (MyRecord__c) myRecord.getRecord();

// Fields can be changed and they'll be saved during promotion save
rec.MyField1__c = 'Hello';
rec.MyField2__c = 'World!;
```

### global void setFields

Sets the fields passed in the map as fields for the wrapped SObject record. The `IsNew `and` IsDeleted `fields will map to the is `New()` and is `Deleted()` methods. If a key in the map is not an SObject field, it will be ignored.

#### API Version

55

#### Signature

`global void setFields(Map<String, Object> fieldValues)`

#### Example


```nolang
cgcloud.TPM_Promotion tpmPromotion;

// Append the object to create a wrapper
cgcloud.TPM_Promotion.Record myRecord = tpmPromotion.append(new MyRecord__c());

// Set field values using a Map
myRecord.setField(new Map<String, Object> {
    'IsNew' => true, // The record is new
    'IsDeleted' => false, // The record is not flagged for deletion
    'MyField1__c' => 'Hello',
    'MyField2__c' => 'World!'
});

// Extract the SObject
MyRecord__c rec = (MyRecord__c) myRecord.getRecord();

myRecord.isNew(); // true
myRecord.isDeleted(); // false
myRecord.getId(); // A temporary SFDC Id
rec.Field1__c; // 'Hello'
rec.Field2__c; // 'World!'
```

### global void setIsDeleted

Sets the record to be deleted or to update the existing one.

#### API Version

55

#### Signature

`global void setIsDeleted(Boolean value)`

### global void setIsNew

Sets the record to be inserted as a new record or to update the existing one.

#### API Version

55

#### Signature

`global void setIsNew(Boolean value)`


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 677c9b233c83d499b16a56ca96fae181438c036d4106db74b1842cc486f665e4
title: RE_Order.Record Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/re-order-record-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/re-order-record-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c18d9d15b821245440ab54173485cbadd53becacb6e6fb11fbe13efbc8f39a6a
products:
  - Consumer Goods
---

# RE_Order.Record Class

The `RE_Order.Record` Apex class provides a wrapper for the order sObject records.

Each instance wraps an `RE_Order` sObject record and provides methods to extract the child sObject records.

## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');

// Append the object to create a wrapper
cgcloud.RE_Order.Record myRecord = orderWrapper.append(
  new MyRecord__c()
);

// Extract the SObject
MyRecord__c rec = (MyRecord__c) myRecord.getRecord();

myRecord.isNew(); // true
myRecord.isDeleted(); // false
myRecord.getId(); // A temporary SFDC Id
rec.Field1__c; // 'Hello'
rec.Field2__c; // 'World!'
```

## Supported Methods

## isDeleted()

Indicates if the record is flagged for deletion or the record is updated during save.

**API Version:** 59.0

**Signature:** global Boolean isDeleted()

## isNew()

Indicates if the record is new or already exists in the database.

**API Version:** 59.0

**Signature:** global Boolean isNew()

## getId()

Returns the temporary ID for the wrapped record. The order save process uses temporary IDs for records that are still not committed to the database.

**API Version:** 59.0

**Signature:** global Boolean getId()

## getOriginalRecord()

Returns the wrapped sObject record. You can update the returned record field values.

**API Version:** 59.0

**Signature:** global Boolean getRecord()


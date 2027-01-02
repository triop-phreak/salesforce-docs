---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 485fc2e42673f05c19527badaf3b8485cc824192fcaca32435096d081f5651b6
title: InsuranceAsyncBulkRecordDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-insuranceasyncbulkrecorddetail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-insuranceasyncbulkrecorddetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ed7c27466bfb27888e29831c7327aa94d23723fa531eb159399618bd28ee8ca
products:
  - Financial Services
---

# InsuranceAsyncBulkRecordDetail

This object is available in API version 64.0 and later.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Fields

### AdditionalInformation

- **Type**: textarea
- **Properties**: Nillable
- **Description**: Additional information related to Insurance Async Bulk Record Detail record processing. For example, a JSON key value pair that is captured for mode detailed analysis.

### Description

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The short description related to the Insurance Async Bulk Record Detail record processing. For example: Insurance Policy creation failed for Group Census Member.

### InsuranceAsyncBulkRequestItemId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The reference record that's processed in the associated Insurance Async Bulk Request.

  This field is a relationship field.

- **Relationship Name**: InsuranceAsyncBulkRequestItem
- **Relationship Type**: Master-detail
- **Refers To**: InsuranceAsyncBulkRequestItem (the master object)

### Name

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name of the Insurance Async Bulk Record Detail.

### ReferenceRecordId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The reference record that's processed in the associated Insurance Async Bulk Request.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Refers To**: GroupCensus, GroupCensusMember, InsurancePolicy, QuoteLineItem

### SequenceNumber

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The sequence number of the reference record in a bulk request.

  Available in API version 67.0 and later.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identifier of the reference record in the source system.

### Status

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the status of the Insurance Async Bulk Record Detail record.
- **Possible values**:

  - `Failed`
  - `In Progress`
  - `Scheduled`
  - `Success`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsuranceAsyncBulkRecordDetailHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

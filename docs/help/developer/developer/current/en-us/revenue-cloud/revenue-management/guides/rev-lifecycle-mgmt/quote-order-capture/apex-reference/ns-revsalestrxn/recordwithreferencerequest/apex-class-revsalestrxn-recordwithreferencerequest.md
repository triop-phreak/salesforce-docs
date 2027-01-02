---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a132e5e3a83950e45a36dcb382dcc22b1b4f85f8881e24eebdf917a7bd58c38
title: RecordWithReferenceRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/recordwithreferencerequest/apex-class-revsalestrxn-recordwithreferencerequest.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsalestrxn-recordwithreferencerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ccdd5958e53fcb8c0e3ba611d8c17b3a5daf4206dd8dd2de613c0bec8b3d116
products:
  - Revenue Cloud
---

# RecordWithReferenceRequest Class

Contains constructors and properties to associate a record object with a reference identifier.

## Namespace

[RevSalesTrxn](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsalestrxn.md)

## Example

```apex
RevSalesTrxn.RecordWithReferenceRequest quoteLineItemRecords = new RevSalesTrxn.RecordWithReferenceRequest('refQuoteItem',quoteLineItemRecord);
```

-   **[RecordWithReferenceRequest Constructors](#recordwithreferencerequest-constructors)**  

    Learn more about the available constructors with the RecordWithReferenceRequest class.

-   **[RecordWithReferenceRequest Properties](#recordwithreferencerequest-properties)**  

    Learn more about the available properties with the RecordWithReferenceRequest class.

## RecordWithReferenceRequest Constructors

Learn more about the available constructors with the RecordWithReferenceRequest class.

The `RecordWithReferenceRequest` class includes these constructors.

-   **[RecordWithReferenceRequest(referenceId, record)](#recordwithreferencerequestreferenceid-record)**  

    Creates an instance of the RecordWithReferenceRequest class to associate a record object with a reference identifier by using the referenceId and record object properties.

### `RecordWithReferenceRequest(referenceId, record)`

Creates an instance of the RecordWithReferenceRequest class to associate a record object with a reference identifier by using the referenceId and record object properties.

#### Signature

`public RecordWithReferenceRequest(String referenceId, RevSalesTrxn.RecordResource record)`


#### Parameters

**_referenceId_**

Type: String

Reference ID that maps to the subrequest response and can be used to reference the response in subsequent subrequests. You can reference the referenceId in either the body or URL of a subrequest. Use this syntax to include a reference: @{referenceId.FieldName}. See [referenceId property of a composite subrequest](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_graph_composite_subrequest.htm).

**_record_**

Type: [RevSalesTrxn.RecordResource](https://developer.salesforce.com/docs/revenue/revenue-management/recordresource/apex-class-revsalestrxn-recordresource.md#recordresource-class)

Record object that’s defined using the `RecordResource` class.

## RecordWithReferenceRequest Properties

Learn more about the available properties with the RecordWithReferenceRequest class.

The `RecordWithReferenceRequest` class has these properties.

-   **[record](#record)**  

    Set the record property to specify the record object that’s defined by using the RecordResource class.

-   **[referenceId](#referenceid)**  

    Set the referenceId property to specify the reference ID that maps to the subrequest response. This reference ID can be used to reference the response in subsequent subrequests.

### `record`

Set the record property to specify the record object that’s defined by using the RecordResource class.

#### Signature

`public RevSalesTrxn.RecordResource record {get; set;}`


#### Property Value

Type: [RevSalesTrxn.RecordResource](https://developer.salesforce.com/docs/revenue/revenue-management/recordresource/apex-class-revsalestrxn-recordresource.md#recordresource-class)

### `referenceId`

Set the referenceId property to specify the reference ID that maps to the subrequest response. This reference ID can be used to reference the response in subsequent subrequests.

#### Signature

`public String referenceId {get; set;}`


#### Property Value

Type: String

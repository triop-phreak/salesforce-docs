---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6da3f8bea644273b2228b2dee41a8ecc23cda6814dd1c63aebd490208cceb66b
title: RecordWithReferenceRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/recordwithreferencerequest/apex-class-placequote-recordwithreferencerequest.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-placequote-recordwithreferencerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 484231a01744fbd82672c0f6434927b186c139e15e0f7a1b46b5b6e799b72153
products:
  - Revenue Cloud
---

# RecordWithReferenceRequest Class

Contains constructors and properties to associate a record object with a reference identifier.

## Namespace

[PlaceQuote](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-placequote.md)

## Example

```apex
PlaceQuote.RecordWithReferenceRequest quoteLineRelationship = new PlaceQuote.RecordWithReferenceRequest('QuoteLineRelationship',quoteLineRelationship1);
```

See [PlaceQuoteRLMApexProcessor](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_placequote_PlaceQuoteRLMApexProcessor.htm#apex_placequote_PlaceQuoteRLMApexProcessor_example_implementation) to refer to an example implementation.

-   **[RecordWithReferenceRequest Constructors](#recordwithreferencerequest-constructors)**  


    Learn more about the available constructors with the `RecordWithReferenceRequest` class.

-   **[RecordWithReferenceRequest Properties](#recordwithreferencerequest-properties)**  


    Learn more about the available properties with the `RecordWithReferenceRequest` class.


## RecordWithReferenceRequest Constructors

Learn more about the available constructors with the `RecordWithReferenceRequest` class.

The `RecordWithReferenceRequest` class includes these constructors.

-   **[RecordWithReferenceRequest(referenceId, record)](#recordwithreferencerequestreferenceid-record)**  


    Creates an instance of the `RecordWithReferenceRequest` class to associate a record object with a reference identifier by using the `referenceId` and `record` object properties.


### `RecordWithReferenceRequest(referenceId, record)`

Creates an instance of the `RecordWithReferenceRequest` class to associate a record object with a reference identifier by using the `referenceId` and `record` object properties.

#### Signature

`public RecordWithReferenceRequest(String referenceId, placequote.RecordResource record)`



#### Parameters

**_referenceId_**

Type: String

Reference ID that maps to the subrequest response and can be used to reference the response in subsequent subrequests. You can reference the referenceId in either the body or URL of a subrequest. Use this syntax to include a reference: @{referenceId.FieldName}. See [referenceId property of a composite subrequest](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_graph_composite_subrequest.htm).

**_record_**

Type: [placequote.RecordResource](https://developer.salesforce.com/docs/revenue/revenue-management/recordresource/apex-class-placequote-recordresource.md#recordresource-class)

Record object that’s defined using the `RecordResource` class.

## RecordWithReferenceRequest Properties

Learn more about the available properties with the `RecordWithReferenceRequest` class.

The `RecordWithReferenceRequest` class includes these properties.

-   **[record](#record)**  


    Set the `record` property to specify the record object that’s defined by using the `RecordResource` class.

-   **[referenceId](#referenceid)**  


    Set the `referenceId` property to specify the reference ID that maps to the subrequest response. This reference ID can be used to reference the response in subsequent subrequests.


### `record`

Set the `record` property to specify the record object that’s defined by using the `RecordResource` class.

#### Signature

`public placequote.RecordResource record {get; set;}`



#### Property Value

Type: [placequote.RecordResource](https://developer.salesforce.com/docs/revenue/revenue-management/recordresource/apex-class-placequote-recordresource.md#recordresource-class)

### `referenceId`

Set the `referenceId` property to specify the reference ID that maps to the subrequest response. This reference ID can be used to reference the response in subsequent subrequests.

#### Signature

`public String referenceId {get; set;}`



#### Property Value

Type: String


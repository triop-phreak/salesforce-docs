---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9128058c067d0ca6c87a0023644899f9bac50d161072c20f0cc3f4d1c81950f
title: GraphRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/graphrequest/apex-class-placequote-graphrequest.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-placequote-graphrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d5775a80ad07389c65b2ab7b699acea22eb9b28a5dbc3fd3a85cabdcdc85232
products:
  - Revenue Cloud
---

# GraphRequest Class

Contains constructors and properties to set the graph ID and a list of records to be ingested. The list of records is specified in a key-value map format that contains the field values of an order.

## Namespace

[PlaceQuote](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-placequote.md)

## Example

Invoke the Place Quote Apex API by using these steps.

-   Set up a quote and quote line item. To associate the Record object with a reference identifier, create an instance of the `RecordWithReferenceRequest` class.

    ```apex
    
             //Quote Setup 
        PlaceQuote.RecordResource quoteRecord = new PlaceQuote.RecordResource(Quote.getSobjectType(),'POST');
        Map<String,Object> quoteFieldValues = new Map<String,Object>();
        quoteFieldValues.put('Name','q-ap12');
        quoteFieldValues.put('OpportunityId','006xx000001aBFcAAM');
        quoteFieldValues.put('Pricebook2Id','01sxx0000005pvRAAQ');
        quoteRecord.fieldValues = quoteFieldValues;
        
               //Quote Line Item Setup
        PlaceQuote.RecordResource quoteLineItemRecord1 = new PlaceQuote.RecordResource(QuoteLineItem.getSobjectType(),'POST');
        Map<String,Object> quoteLineItemFieldValues = new Map<String,Object>();
        quoteLineItemFieldValues.put('Product2Id','01txx0000006ibwAAA');
        quoteLineItemFieldValues.put('PricebookEntryId','01uxx0000008zPqAAI');
        quoteLineItemFieldValues.put('Quantity','2.0');
        quoteLineItemFieldValues.put('UnitPrice','5.0');
        quoteLineItemFieldValues.put('StartDate','2023-03-15');
        quoteLineItemFieldValues.put('QuoteId','@{refQuote.id}');
        quoteLineItemRecord1.fieldValues = quoteLineItemFieldValues;
        PlaceQuote.RecordWithReferenceRequest quoteItemRecords = new PlaceQuote.RecordWithReferenceRequest('refQuote',quoteRecord);
        PlaceQuote.RecordWithReferenceRequest quoteLineItemRecords1 = new PlaceQuote.RecordWithReferenceRequest('refQuoteItem1',quoteLineItemRecord1);
       
    ```

-   To create a quote line relationship, create an instance of the `RecordResource` class.

    ```apex
    PlaceQuote.RecordResource quoteLineRelationship1 = new PlaceQuote.RecordResource(QuoteLineRelationship.getSobjectType(),'POST');
        Map<String,Object> quoteLineRelationshipValues = new Map<String,Object>();
        quoteLineRelationshipValues.put('ProductRelationshipTypeId','0yoxx00000000JNAAY');
        quoteLineRelationshipValues.put('MainQuoteLineId','@{refQuoteItem2.id}');
        quoteLineRelationshipValues.put('AssociatedQuoteLineId','@{refQuoteItem1.id}');
        quoteLineRelationshipValues.put('AssociatedQuoteLinePricing','IncludedInBundlePrice');
        quoteLineRelationship1.fieldValues = quoteLineRelationshipValues;
    ```

-   Create the list of records to be ingested.

    ```apex
    
        PlaceQuote.RecordWithReferenceRequest quoteLineRelationship = new PlaceQuote.RecordWithReferenceRequest('QuoteLineRelationship',quoteLineRelationship1);
        List<PlaceQuote.RecordWithReferenceRequest> listOfRecords = new List<PlaceQuote.RecordWithReferenceRequest>();
        listOfRecords.add(quoteItemRecords);
        listOfRecords.add(quoteLineItemRecords1);
        listOfRecords.add(quoteLineItemRecords2);
        listOfRecords.add(quoteLineRelationship);
    ```

-   To contain all record objects, create an instance of the `GraphRequest` class.

    **note:** The `CatalogRatesPreferenceEnum` enum is available when the Usage-Based Selling feature is enabled.

    ```apex
    
        PlaceQuote.GraphRequest graph = new PlaceQuote.GraphRequest('test',listOfRecords);
        PlaceQuote.ConfigurationOptionsInput cInput = new PlaceQuote.ConfigurationOptionsInput();
        PlaceQuote.CatalogRatesPreferenceEnum catalogRatesPreference = PlaceQuote.CatalogRatesPreferenceEnum.Fetch;
    ....PlaceQuote.ConfigurationInputEnum configurationPreference = PlaceQuote.ConfigurationInputEnum.RunAndAllowErrors;
        PlaceQuote.PricingPreferenceEnum pricingPreference = PlaceQuote.PricingPreferenceEnum.System;
        //System.debug(graph);
          
        //Place Quote Call
        PlaceQuote.PlaceQuoteResponse resp = PlaceQuote.PlaceQuoteRLMApexProcessor.execute(pricingPreference, catalogRatesPreference, graph, configurationPreference, cInput);
        System.debug(resp);
    ```

-   **[GraphRequest Constructors](#graphrequest-constructors)**  

    Learn more about the available constructors with the `GraphRequest` class.

-   **[GraphRequest Properties](#graphrequest-properties)**  

## GraphRequest Constructors

Learn more about the available constructors with the `GraphRequest` class.

The `GraphRequest` class includes these constructors.

-   **[GraphRequest(graphId, records)](#graphrequestgraphid-records)**  

    Creates an instance of the `GraphRequest` class to assign the graph ID and a list of records to be ingested.

### `GraphRequest(graphId, records)`

Creates an instance of the `GraphRequest` class to assign the graph ID and a list of records to be ingested.

#### Signature

`public GraphRequest(String graphId, List<placequote.RecordWithReferenceRequest> records)`


#### Parameters

**_graphId_**

Type: String

ID of the graph.

**_records_**

Type: List\<[placequote.RecordWithReferenceRequest](https://developer.salesforce.com/docs/revenue/revenue-management/recordwithreferencerequest/apex-class-placequote-recordwithreferencerequest.md#recordwithreferencerequest-class)>

List of records to be ingested.

## GraphRequest Properties

The following are properties for `GraphRequest`.

-   **[graphId](#graphid)**  

    Set the `graphId` property to assign the ID value of the graph.

### `graphId`

Set the `graphId` property to assign the ID value of the graph.

#### Signature

`public String graphId {get; set;}`


#### Property Value

Type: String

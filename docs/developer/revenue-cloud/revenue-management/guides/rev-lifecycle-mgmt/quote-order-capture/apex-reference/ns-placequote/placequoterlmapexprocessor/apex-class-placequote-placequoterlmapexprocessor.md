---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 199fc9e157cf86c8f9780568239a7fe7cb1389d9a1597f6e90c49794d97a5091
title: PlaceQuoteRLMApexProcessor Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/placequoterlmapexprocessor/apex-class-placequote-placequoterlmapexprocessor.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-placequote-placequoterlmapexprocessor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a415a3ba0bb1d80f28f7feb5cc21e5822e1dbd85756f4ac3e8d9d56ece306b7d
products:
  - Revenue Cloud
---

# PlaceQuoteRLMApexProcessor Class

Contains methods to place a quote with details of the graph request, pricing preferences, and configuration options.

## Namespace

[PlaceQuote](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-placequote.md)

-   **[PlaceQuoteRLMApexProcessor Methods](#placequoterlmapexprocessor-methods)**  


    Learn more about the methods available with the `PlaceQuoteRLMApexProcessor` class.

-   **[PlaceQuoteRLMApexProcessor Example Implementation](#placequoterlmapexprocessor-example-implementation)**  


    To place a quote from Apex, refer to the example implementation of the `PlaceQuoteRLMApexProcessor` class.


## PlaceQuoteRLMApexProcessor Methods

Learn more about the methods available with the `PlaceQuoteRLMApexProcessor` class.

The `PlaceQuoteRLMApexProcessor` class includes these methods.

-   **[execute(pricingPreferenceEnum, graphRequest, configurationInputEnum, configurationOptionsInput)](#executepricingpreferenceenum-graphrequest-configurationinputenum-configurationoptionsinput)**  


    Use the method in the `PlaceQuoteExecutor` class to execute the Place Quote Apex API request by assigning the properties for graph request, pricing references, and configuration options.

-   **[execute(pricingPreferenceEnum, catalogRatesPreference, graphRequest, configurationInputEnum, configurationOptionsInput)](#executepricingpreferenceenum-catalogratespreference-graphrequest-configurationinputenum-configurationoptionsinput)**  


    Use the method in the `PlaceQuoteExecutor` class to execute the Place Quote Apex API request by assigning the properties for graph request, pricing references, and configuration options. This method also includes the property to define fetching of rate card entries.


### `execute(pricingPreferenceEnum, graphRequest, configurationInputEnum, configurationOptionsInput)`

Use the method in the `PlaceQuoteExecutor` class to execute the Place Quote Apex API request by assigning the properties for graph request, pricing references, and configuration options.

#### Signature

`public static placequote.PlaceQuoteResponse execute(placequote.PricingPreferenceEnum pricingPreferenceEnum, placequote.GraphRequest graphRequest, placequote.ConfigurationInputEnum configurationInputEnum, placequote.ConfigurationOptionsInput configurationOptionsInput)`



#### Parameters

**_pricingPreferenceEnum_**

Type: [placequote.PricingPreferenceEnum](https://developer.salesforce.com/docs/revenue/revenue-management/pricingpreferenceenum/apex-enum-placequote-pricingpreferenceenum.md)

Pricing preference during the quote process.

**_graphRequest_**

Type: [placequote.GraphRequest](https://developer.salesforce.com/docs/revenue/revenue-management/graphrequest/apex-class-placequote-graphrequest.md#graphrequest-class)

The sObject graph values of the quote payload to be ingested.

**_configurationInputEnum_**

Type: [placequote.ConfigurationInputEnum](https://developer.salesforce.com/docs/revenue/revenue-management/configurationinputenum/apex-enum-placequote-configurationinputenum.md)

Configuration input for the quote process.

**_configurationOptionsInput_**

Type: [placequote.ConfigurationOptionsInput](https://developer.salesforce.com/docs/revenue/revenue-management/configurationoptionsinput/apex-class-placequote-configurationoptionsinput.md#configurationoptionsinput-class)

Configuration options during the ingestion process.

#### Return Value

Type: [placequote.PlaceQuoteResponse](https://developer.salesforce.com/docs/revenue/revenue-management/placequoteresponse/apex-class-placequote-placequoteresponse.md#placequoteresponse-class)

### `execute(pricingPreferenceEnum, catalogRatesPreference, graphRequest, configurationInputEnum, configurationOptionsInput)`

Use the method in the `PlaceQuoteExecutor` class to execute the Place Quote Apex API request by assigning the properties for graph request, pricing references, and configuration options. This method also includes the property to define fetching of rate card entries.

#### Signature

`public static placequote.PlaceQuoteResponse execute(placequote.PricingPreferenceEnum pricingPreferenceEnum, placequote.CatalogRatesPreferenceEnum catalogRatesPreference, placequote.GraphRequest graphRequest, placequote.ConfigurationInputEnum configurationInputEnum, placequote.ConfigurationOptionsInput configurationOptionsInput)`



#### Parameters

**_pricingPreferenceEnum_**

Type: [placequote.PricingPreferenceEnum](https://developer.salesforce.com/docs/revenue/revenue-management/pricingpreferenceenum/apex-enum-placequote-pricingpreferenceenum.md)

Pricing preference during the quote process.

**_catalogRatesPreference_**

Type: [placequote.CatalogRatesPreferenceEnum](https://developer.salesforce.com/docs/revenue/revenue-management/catalogratespreferenceenum/apex-enum-placequote-catalogratespreferenceenum.md)

The rate card entries defined in the catalog that must be fetched for quote line items, with usage-based pricing during the quote creation process. The `CatalogRatesPreferenceEnum` enum is available when the Usage-Based Selling feature is enabled.

**_graphRequest_**

Type: [placequote.GraphRequest](https://developer.salesforce.com/docs/revenue/revenue-management/graphrequest/apex-class-placequote-graphrequest.md#graphrequest-class)

The sObject graph values of the quote payload to be ingested.

**_configurationInputEnum_**

Type: [placequote.ConfigurationInputEnum](https://developer.salesforce.com/docs/revenue/revenue-management/configurationinputenum/apex-enum-placequote-configurationinputenum.md)

Configuration input for the quote process.

**_configurationOptionsInput_**

Type: [placequote.ConfigurationOptionsInput](https://developer.salesforce.com/docs/revenue/revenue-management/configurationoptionsinput/apex-class-placequote-configurationoptionsinput.md#configurationoptionsinput-class)

Configuration options during the ingestion process.

#### Return Value

Type: [placequote.PlaceQuoteResponse](https://developer.salesforce.com/docs/revenue/revenue-management/placequoteresponse/apex-class-placequote-placequoteresponse.md#placequoteresponse-class)

## PlaceQuoteRLMApexProcessor Example Implementation

To place a quote from Apex, refer to the example implementation of the `PlaceQuoteRLMApexProcessor` class.

### Namespace

[PlaceQuote](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-placequote.md)

### Usage

Customize this example to suit your requirements. Create the list of records to be ingested by using these steps. Replace the respective IDs with the values that are present in your org. For example, replace the value of `${Pricebook2Id}` field with the price book ID that’s present in the org.


### Example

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

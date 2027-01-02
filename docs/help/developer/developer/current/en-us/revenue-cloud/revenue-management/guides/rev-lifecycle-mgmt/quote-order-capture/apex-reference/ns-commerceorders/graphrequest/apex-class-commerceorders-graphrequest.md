---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 927a6c2f0207113c852c9efcbc8232c0119507c86811bba88e497c0a229d9e5f
title: GraphRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/graphrequest/apex-class-commerceorders-graphrequest.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-commerceorders-graphrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa9008df0c2d23e4e6f17bb12cc470d51ca0d104f4f85b3f18e6326f7cdf1c47
products:
  - Revenue Cloud
---

# GraphRequest Class

Contains constructors and properties to set the graph ID and a list of records to be ingested. The list of records is specified in a key-value map format that contains the field values of an order.

## Namespace

[CommerceOrders](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-commerceorders.md)

## Example

Create the list of records to be ingested by using these steps.

-   Create the list of records by constructing the `Map<String, Object>` map of field values of an order.

    ```apex
    List<CommerceOrders.RecordWithReferenceRequest> recordNodes = new List<CommerceOrders.RecordWithReferenceRequest>();
        
    // Prepare for the Order 
    Map<String,Object> orderFieldValues = new Map<String,Object>();
    orderFieldValues.put('Pricebook2Id', '01sDU0000000lEIYAY');
    orderFieldValues.put('AccountId', '001DU000001nIPKYA2');
    orderFieldValues.put('EffectiveDate', '2024-01-01');
    ```

-   To create a record object from the field values, create an instance of the `RecordResource` class.

    ```apex
    
    CommerceOrders.RecordResource orderRecord = new CommerceOrders.RecordResource(Order.getSobjectType(), 'POST');
    orderRecord.fieldValues = orderFieldValues;
    ```

-   To associate the Record object with a reference identifier, create an instance of the `RecordWithReferenceRequest` class.

    ```apex
    
    CommerceOrders.RecordWithReferenceRequest orderRecordNode = new CommerceOrders.RecordWithReferenceRequest('refOrder', orderRecord);
    recordNodes.add(orderRecordNode);
    
    // Prepare for the App Usage Assignment
    Map<String,Object> auaFieldValues = new Map<String,Object>();
    auaFieldValues.put('AppUsageType', 'RevenueLifecycleManagement');
    auaFieldValues.put('RecordId', '@{refOrder.id}');
    
    CommerceOrders.RecordResource auaRecord = new CommerceOrders.RecordResource(AppUsageAssignment.getSobjectType(), 'POST');
    auaRecord.fieldValues = auaFieldValues;
    
    CommerceOrders.RecordWithReferenceRequest auaRecordNode = new CommerceOrders.RecordWithReferenceRequest('refAppTag', auaRecord);
    recordNodes.add(auaRecordNode);
    
    // Prepare for the Order Item
    Map<String,Object> oiFieldValues = new Map<String,Object>();
    oiFieldValues.put('OrderId', '@{refOrder.id}');
    oiFieldValues.put('PricebookEntryId', '01uDU000000YPkIYAW');
    oiFieldValues.put('Product2Id', '01tDU000000ESCSYA4');
    oiFieldValues.put('Quantity', 2);
    oiFieldValues.put('UnitPrice', 800);
    
    CommerceOrders.RecordResource oiRecord = new CommerceOrders.RecordResource(OrderItem.getSobjectType(), 'POST');
    oiRecord.fieldValues = oiFieldValues;
    
    CommerceOrders.RecordWithReferenceRequest oiRecordNode = new CommerceOrders.RecordWithReferenceRequest('refOrderItem', oiRecord);
    recordNodes.add(oiRecordNode);
    
    ```

-   Invoke the Place Order Apex API.

    **note:** The `CatalogRatesPreferenceEnum` enum is available when the Usage-Based Selling feature is enabled.

    ```apex
    
    
    // Invoke the Place Order Apex API
    CommerceOrders.PricingPreferenceEnum pricingPreference = CommerceOrders.PricingPreferenceEnum.System;
    CommerceOrders.CatalogRatesPreferenceEnum catalogRatesPreference = CommerceOrders.CatalogRatesPreferenceEnum.Fetch;
    CommerceOrders.ConfigurationInputEnum configurationPreference = CommerceOrders.ConfigurationInputEnum.RunAndAllowErrors;
    CommerceOrders.ConfigurationOptionsInput configurationInput = new CommerceOrders.ConfigurationOptionsInput();
    configurationInput.validateProductCatalog = true;
    configurationInput.validateAmendRenewCancel = true;
    configurationInput.executeConfigurationRules = true;
    configurationInput.addDefaultConfiguration = true;
    ```

-   To contain all record objects, create an instance of the `GraphRequest` class.

    ```apex
    
    CommerceOrders.GraphRequest graph = new CommerceOrders.GraphRequest('testGraph', recordNodes);
    CommerceOrders.PlaceOrderResult result = CommerceOrders.PlaceOrderExecutor.execute(graph, pricingPreference, catalogRatesPreference, configurationPreference, configurationInput);
    
    // Process any error, if exists
    if (!result.success) {
      List<ConnectApi.PlaceOrderErrorResponse> errors = result.responseError;
      for (ConnectApi.PlaceOrderErrorResponse error : errors) {
        System.debug(error.errorCode + ': ' + error.message);
      }
    }
    ```

-   **[GraphRequest Constructors](#graphrequest-constructors)**  

    Learn more about the available constructors with the `GraphRequest` class.

-   **[GraphRequest Properties](#graphrequest-properties)**  

    Learn more about the available properties with the `GraphRequest` class.

## GraphRequest Constructors

Learn more about the available constructors with the `GraphRequest` class.

The `GraphRequest` class includes these constructors.

-   **[GraphRequest(graphId, records)](#graphrequestgraphid-records)**  

    Creates an instance of the `GraphRequest` class to assign the graph ID and a list of records to be ingested.

### `GraphRequest(graphId, records)`

Creates an instance of the `GraphRequest` class to assign the graph ID and a list of records to be ingested.

#### Signature

`public GraphRequest(String graphId, List<commerceorders.RecordWithReferenceRequest> records)`


#### Parameters

**_graphId_**

Type: String

ID of the graph.

**_records_**

Type: List\<[commerceorders.RecordWithReferenceRequest](https://developer.salesforce.com/docs/revenue/revenue-management/recordwithreferencerequest/apex-class-commerceorders-recordwithreferencerequest.md#recordwithreferencerequest-class)>

List of records to be ingested.

## GraphRequest Properties

Learn more about the available properties with the `GraphRequest` class.

The `GraphRequest` class includes these properties.

-   **[graphId](#graphid)**  

    Set the `graphId` property to assign the ID value of the graph.

### `graphId`

Set the `graphId` property to assign the ID value of the graph.

#### Signature

`public String graphId {get; set;}`


#### Property Value

Type: String

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9af46d9c7b0a3e78fcf48e82a7710e18cb33716b589c6eeee72fd7760a59c79a
title: PlaceOrderExecutor Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/placeorderexecutor/apex-class-commerceorders-placeorderexecutor.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-commerceorders-placeorderexecutor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b69cc906bfa5f740e6aa625e84fafb01c347aadb514e62ba87f9902beaf1e29c
products:
  - Revenue Cloud
---

# PlaceOrderExecutor Class

Contains methods to place an order with details of the graph request, pricing preferences, and configuration options.

## Namespace

[CommerceOrders](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-commerceorders.md)

## Example

```apex
CommerceOrders.PlaceOrderResult resp = CommerceOrders.PlaceOrderExecutor.execute(graph,internalEnum,cEnum,cInput,catalogRatesPreference);
```

-   **[PlaceOrderExecutor Methods](#placeorderexecutor-methods)**  

    Learn more about the methods available with the `PlaceOrderExecutor` class.

-   **[PlaceOrderExecutor Example Implementation](#placeorderexecutor-example-implementation)**  

    Place orders with integrated pricing, configuration, and validation, and manage them throughout their entire lifecycle. To place an order from Apex, refer to the example implementation of the `PlaceOrderExecutor` class.

## PlaceOrderExecutor Methods

Learn more about the methods available with the `PlaceOrderExecutor` class.

The `PlaceOrderExecutor` class includes these methods.

-   **[execute(graphRequest, pricingPreferenceEnum, configurationInputEnum, configurationOptionsInput)](#executegraphrequest-pricingpreferenceenum-configurationinputenum-configurationoptionsinput)**  

    Use the method in the `PlaceOrderExecutor` class to execute the Place Order Apex API request by assigning the properties for graph request, pricing reference, and configuration options.

-   **[execute(graphRequest, pricingPreferenceEnum, catalogRatesPreference, configurationInputEnum, configurationOptionsInput)](#executegraphrequest-pricingpreferenceenum-catalogratespreference-configurationinputenum-configurationoptionsinput)**  

    Use the method in the `PlaceOrderExecutor` class to execute the Place Order Apex API request by assigning the properties for graph request, pricing reference, and configuration options. This method also includes the property to define fetching of rate card entries.

-   **[execute(graphRequest)](#executegraphrequest)**  

    Use the method in the `PlaceOrderExecutor` class to execute the Place Order Apex API request by assigning the properties for graph request.

### `execute(graphRequest, pricingPreferenceEnum, configurationInputEnum, configurationOptionsInput)`

Use the method in the `PlaceOrderExecutor` class to execute the Place Order Apex API request by assigning the properties for graph request, pricing reference, and configuration options.

#### Signature

`public static commerceorders.PlaceOrderResult execute(commerceorders.GraphRequest graphRequest, commerceorders.PricingPreferenceEnum pricingPreferenceEnum, commerceorders.ConfigurationInputEnum configurationInputEnum, commerceorders.ConfigurationOptionsInput configurationOptionsInput)`


#### Parameters

**_graphRequest_**

Type: [commerceorders.GraphRequest](https://developer.salesforce.com/docs/revenue/revenue-management/graphrequest/apex-class-commerceorders-graphrequest.md#graphrequest-class)

The sObject graph values of the order payload to be ingested.

**_pricingPreferenceEnum_**

Type: [commerceorders.PricingPreferenceEnum](https://developer.salesforce.com/docs/revenue/revenue-management/pricingpreferenceenum/apex-enum-commerceorders-pricingpreferenceenum.md)

Pricing preference during the order process.

**_configurationInputEnum_**

Type: [commerceorders.ConfigurationInputEnum](https://developer.salesforce.com/docs/revenue/revenue-management/configurationinputenum/apex-enum-commerceorders-configurationinputenum.md)

Configuration input for the place order process.

**_configurationOptionsInput_**

Type: [commerceorders.ConfigurationOptionsInput](https://developer.salesforce.com/docs/revenue/revenue-management/configurationoptionsinput/apex-class-commerceorders-configurationoptionsinput.md#configurationoptionsinput-class)

Configuration options during the ingestion process.

#### Return Value

Type: [commerceorders.PlaceOrderResult](https://developer.salesforce.com/docs/revenue/revenue-management/placeorderresult/apex-class-commerceorders-placeorderresult.md#placeorderresult-class)

### `execute(graphRequest, pricingPreferenceEnum, catalogRatesPreference, configurationInputEnum, configurationOptionsInput)`

Use the method in the `PlaceOrderExecutor` class to execute the Place Order Apex API request by assigning the properties for graph request, pricing reference, and configuration options. This method also includes the property to define fetching of rate card entries.

#### Signature

`public static commerceorders.PlaceOrderResult execute(commerceorders.GraphRequest graphRequest, commerceorders.PricingPreferenceEnum pricingPreferenceEnum, commerceorders.CatalogRatesPreferenceEnum catalogRatesPreferenceEnum, commerceorders.ConfigurationInputEnum configurationInputEnum, commerceorders.ConfigurationOptionsInput configurationOptionsInput)`


#### Parameters

**_graphRequest_**

Type: [commerceorders.GraphRequest](https://developer.salesforce.com/docs/revenue/revenue-management/graphrequest/apex-class-commerceorders-graphrequest.md#graphrequest-class)

The sObject graph values of the order payload to be ingested.

**_pricingPreferenceEnum_**

Type: [commerceorders.PricingPreferenceEnum](https://developer.salesforce.com/docs/revenue/revenue-management/pricingpreferenceenum/apex-enum-commerceorders-pricingpreferenceenum.md)

Pricing preference during the order process.

**_catalogRatesPreference_**

Type: [commerceorders.CatalogRatesPreferenceEnum](https://developer.salesforce.com/docs/revenue/revenue-management/catalogratespreferenceenum/apex-enum-commerceorders-catalogratespreferenceenum.md)

The rate card entries defined in the catalog that must be fetched for order items, with usage-based pricing during the order creation process. The `CatalogRatesPreferenceEnum` enum is available when the Usage-Based Selling feature is enabled.

**_configurationInputEnum_**

Type: [commerceorders.ConfigurationInputEnum](https://developer.salesforce.com/docs/revenue/revenue-management/configurationinputenum/apex-enum-commerceorders-configurationinputenum.md)

Configuration input for the place order process.

**_configurationOptionsInput_**

Type: [commerceorders.ConfigurationOptionsInput](https://developer.salesforce.com/docs/revenue/revenue-management/configurationoptionsinput/apex-class-commerceorders-configurationoptionsinput.md#configurationoptionsinput-class)

Configuration options during the ingestion process.

#### Return Value

Type: [commerceorders.PlaceOrderResult](https://developer.salesforce.com/docs/revenue/revenue-management/placeorderresult/apex-class-commerceorders-placeorderresult.md#placeorderresult-class)

### `execute(graphRequest)`

Use the method in the `PlaceOrderExecutor` class to execute the Place Order Apex API request by assigning the properties for graph request.

#### Signature

`public static commerceorders.PlaceOrderResult execute(commerceorders.GraphRequest graphRequest)`


#### Parameters

**_graphRequest_**

Type: [commerceorders.GraphRequest](https://developer.salesforce.com/docs/revenue/revenue-management/graphrequest/apex-class-commerceorders-graphrequest.md#graphrequest-class)

The sObject graph values of the order payload to be ingested.

#### Return Value

Type: [commerceorders.PlaceOrderResult](https://developer.salesforce.com/docs/revenue/revenue-management/placeorderresult/apex-class-commerceorders-placeorderresult.md#placeorderresult-class)

## PlaceOrderExecutor Example Implementation

Place orders with integrated pricing, configuration, and validation, and manage them throughout their entire lifecycle. To place an order from Apex, refer to the example implementation of the `PlaceOrderExecutor` class.

### Namespace

[commerceorders](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-commerceorders.md)

### Usage

Customize this example to suit your requirements. Create the list of records to be ingested by using these steps. Replace the respective IDs with the values that are present in your org. For example, replace the value of `${Pricebook2Id}` field with the price book ID that’s present in the org.

### Example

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

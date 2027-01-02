---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aee154dce0789b658755af331a057a085b6fedb5727fac3c8a1f2dfb6b1cdf0b
title: SignalingApexProcessor Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/apex-reference/ns-revsignaling/signalingapexprocessor/apex-interface-revsignaling-signalingapexprocessor.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-interface-revsignaling-signalingapexprocessor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67157c0744af15bd61a070a2adf3414be31df6d31f3d9107401b43c95ea9572f
products:
  - Revenue Cloud
---

# SignalingApexProcessor Interface

Defines the context-driven orchestration logic based on procedure plan instance and contextual instance.

## Namespace

[RevSignaling](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsignaling.md)

## Usage

Here's a sample implementation of the SignalingApexProcessor interface.


```apex
public class SignalingApexProcessorImpl implements RevSignaling.SignalingApexProcessor {

    public RevSignaling.TransactionResponse execute(RevSignaling.TransactionRequest request) {
        System.debug('Executing SampleValidClass...');
        System.debug('Procedure Plan: ' + request.procedurePlanInstance);
        System.debug('Context Instance: ' + request.ctxInstanceId);
        
        // Add your logic here
        
        // Return the response
        RevSignaling.TransactionResponse response = new RevSignaling.TransactionResponse();
        response.status = RevSignaling.TransactionStatus.SUCCESS;
        response.message = 'Apex method was successfully executed!';
        return response;
    }
}
```

Refer to [Customize Your Pricing Procedures With Apex Hooks](https://help.salesforce.com/s/articleView?id=ind.pricing_customize_pricing_procedures_with_apex_hooks.htm) for additional samples that cover unique pricing scenarios by implementing this interface.

-   **[SignalingApexProcessor Methods](#signalingapexprocessor-methods)**  

    The SignalingApexProcessor method executes the specified transaction request, which returns the corresponding response.

-   **[SignalingApexProcessor Example Implementation](#signalingapexprocessor-example-implementation)**  

    Refer to the example implementation of the SignalingApexProcessor interface to define a context-driven orchestration logic.

## SignalingApexProcessor Methods

The SignalingApexProcessor method executes the specified transaction request, which returns the corresponding response.

The `SignalingApexProcessor` class includes these methods.

-   **[execute(var1)](#executevar1)**  

    Executes the parameter that's specified in the instance of a transaction request.

### `execute(var1)`

Executes the parameter that's specified in the instance of a transaction request.

#### Signature

`public RevSignaling.TransactionResponse execute(RevSignaling.TransactionRequest var1)`


#### Parameters

**_var1_**

Type: [RevSignaling.TransactionRequest](https://developer.salesforce.com/docs/revenue/revenue-management/transactionrequest/apex-class-revsignaling-transactionrequest.md#transactionrequest-class)

Instance of the TransactionRequest class containing the execution parameter.

#### Return Value

Type: [RevSignaling.TransactionResponse](https://developer.salesforce.com/docs/revenue/revenue-management/transactionresponse/apex-class-revsignaling-transactionresponse.md#transactionresponse-class)

Response from the orchestration.

## SignalingApexProcessor Example Implementation

Refer to the example implementation of the SignalingApexProcessor interface to define a context-driven orchestration logic.

This is an example implementation of the `RevSignaling.SignalingApexProcessor` interface.


```apex
public class SignalingApexProcessorImpl implements RevSignaling.SignalingApexProcessor {

    public RevSignaling.TransactionResponse execute(RevSignaling.TransactionRequest request) {
        System.debug('Executing SampleValidClass...');
        System.debug('Procedure Plan: ' + request.procedurePlanInstance);
        System.debug('Context Instance: ' + request.ctxInstanceId);
        
        // Add your logic here
        
        // Return the response
        RevSignaling.TransactionResponse response = new RevSignaling.TransactionResponse();
        response.status = RevSignaling.TransactionStatus.SUCCESS;
        response.message = 'Apex method was successfully executed!';
        return response;
    }
}
```

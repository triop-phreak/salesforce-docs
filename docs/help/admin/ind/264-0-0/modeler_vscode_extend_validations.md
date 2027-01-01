---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c3e7e748955cb0dd260b84e511e426e7294dd72363fe191b959642cbaa51aa5
title: Extend Validations for Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_extend_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_extend_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e5d73908d89ee796a5737cc1c1990d2c991fa1041d9dc6ae0b02d3781d2895e
description: Consumer Goods Cloud Mobile App Framework supports validations that check for exceptions within asynchronous Business Logic (BL) contracts. The BL contracts are validated on saving, importing, during generator calls and are manually triggered from the Implementation Backend Environment (IBE). The validation includes checking the structural correctness of the contract, validating promise chains in asynchronous BL contracts, and checking asynchronous calls in synchronous contracts.
products:
  - Consumer Goods
release: "264"
---
# Extend Validations for Framework

Consumer Goods Cloud Mobile App Framework supports validations that check for exceptions within asynchronous Business Logic (BL) contracts. The BL contracts are validated on saving, importing, during generator calls and are manually triggered from the Implementation Backend Environment (IBE). The validation includes checking the structural correctness of the contract, validating promise chains in asynchronous BL contracts, and checking asynchronous calls in synchronous contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Steps to Prevent Error Situations in BL Contracts

- Don’t use asynchronous calls in synchronous contracts.
- Asynchronous contracts must return a promise. When you call an asynchronous method inside an asynchronous contract, it also returns a promise. In many cases you can return the promise of the asynchronous method as a result of the contract call. The resolve or reject function chain can be manipulated inside the contract to return contract-specific information.
- If you must return a separate promise by your asynchronous contract, ensure that you cover all the outcomes of any asynchronous method that you call inside the contract.

Examples of Continuous and Broken Promise Chain

- Continuous Promise Chain: Following are the code samples for continuous promise chain in different scenarios. Returns the promise unchanged
    
    ```
    return someObject.doSomethingAsynchronous();
    ```
    
    The result is reset before the promise is resolved for extended result. Rejected promise is returned unchanged.
    
    ```
     return someObject.doSomethingAsynchronous().then(function(result){
     // next line converts the result into a JSON object
     return {theResult: result};
     });
    ```
    
    Changes the result before the promise is resolved. Rejected promise is changed to a resolved promise.
    
    ```
    return someObject.doSomethingAsynchronous().then(function(result){
    return {theResult: result};
    },function(error){
    return {theError: error};
    });
    ```
- Broken Promise Chain: Following is the code sample for broken promise chain in the given scenario.
    
    If a new deferred is introduced, all other exceptions must be handled in the contract itself.
    
    ```
    var deferred = when.defer();
    someObject.doSomethingAsynchronous().then(function(result){
     // all exceptions here can NOT be handled by the framework
     deferred.resolve(result);
    }, function(error){
     deferred.reject(error);
    }).catch(fuction(error) {
     deferred.reject(error);
    });
    return deferred.promise;
    ```
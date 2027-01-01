---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 596f5e14597f3090392f59a6251ce5ae68591987d3f93d3eae876b0583c2bb92
title: Creating a Custom Context Parser
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_creating_a_custom_context_parser_652097.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_creating_a_custom_context_parser_652097.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908d8d529f07b382f3ba1bab4d480a5cf521674e04354fc816fa7f862fb717fe
description: Depending on the object type, ContextInputParserInterfaceContextInputParserInterface invokes one of five interfaces to parse context information for the object. You can create custom context parsers for additional objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Creating a Custom Context Parser

Depending on the object type, ContextInputParserInterfaceContextInputParserInterface invokes one of five interfaces to parse context information for the object. You can create custom context parsers for additional objects.

- AccountContextInterfaceAccountContextInterface
- AssetsContextInterfaceAssetsContextInterface
- ContractContextInterfaceContractContextInterface
- GroupContextInterfaceGroupContextInterface
- UserContextInterfaceUserContextInterface

To create custom context parsers for additional objects:

1. Add a new context type to the CacheAPI.CustomGroupContextItemsCPQ Configuration Settings Reference CPQ custom setting.
2. Create a new ContextInputParserHook interface and implementation that can accept the new context type.
3. Create a new interface and implementation to parse the new context type.

The following sections describe these steps in detail.

## Adding the New Context Type to CacheAPI.CustomGroupContextItems

The context types for Account, Asset, Contract, Group, and User objects are available by default. Custom context types must be defined.

The CPQ custom setting that lists custom context types is named CacheAPI.CustomGroupContextItemsCPQ Configuration Settings Reference. By default, this setting has no value: it is an empty string. Multiple values are separated by commas.

For example, if an AccountBilling custom context type already exists, then to add a PaymentMethod custom context type, you change the CacheAPI.CustomGroupContextItems value to `AccountBilling,PaymentMethod`.

For the steps to change values, see Adding CPQ Configuration Setup Custom Settings.

## Creating a New ContextInputParserHook Interface and Implementation

The ContextInputParserHook interface handles pre- and post-execution input parsing for the ContextInputParserInterface and allows the addition of custom context parsers. Create this interface with the following structure:

**Type**

Loosely typed

**Triggered When**

Invoked by one of the provided or custom ContextParser implementations.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301122e177">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301122e182">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d301122e177 ">
              <p style="margin-bottom:0;">public</p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d301122e182 ">
              <p style="margin-bottom:0;"> <code>vlocity_cmt.VOIInvoker.invokeMethod('ContextInputParserHook', methodName, input, output, options);</code>
              </p>
            </td>
          </tr>
        </tbody>
      </table>

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

- methodName: invokeInputParserPreInvokes
    
    - input: Map<String, Object>
        
        - param: contextType, Type: String
    - output: Map<String, Object> ContextValue
    - options: Map<String, Object>
- methodName: invokeInputParserPostInvokes
    
    - input: Map<String, Object>
        
        - param: contextType, Type: String
    - output: Map<String, Object> ContextValue
    - options: Map<String, Object>

**Sample Implementation**

```
global class ContextInputParserHook implements vlocity_cmt.VlocityOpenInterface {
   public static List<vlocity_cmt__PaymentMethod__c> paymentMethods =
      new List<vlocity_cmt__PaymentMethod__c>();
   global ContextInputParserHook() {}
   global Boolean invokeMethod(String methodName, Map<String, Object> input,
         Map<String, Object> output, Map<String, Object> options) {
      try {
         if(methodName == 'parseContextInput.PreInvoke') {
            invokeInputParserPreInvokes(input, output, options);
         } else if(methodName == 'parseContextInput.PostInvoke') {
            invokeInputParserPostInvokes(input, output, options);
         }
         return true;
      }
      catch (Exception ex) {
         System.debug('--- Exception: ' + ex.getMessage());
         System.debug('--- Stack Trace: ' + ex.getStackTraceString());
         throw ex;
      }
   }
 
   private Boolean invokeInputParserPreInvokes(Map<String, Object> input,
         Map<String, Object> output, Map<String, Object> options) {
      String contextType = (String)input.get('ContextType');
      if(contextType == 'Account') {
 
      } else if(contextType == 'Assets') {
 
      } else if(contextType == 'User') {
 
      } else if(contextType == 'Contract') {
 
      } else if(contextType == 'PaymentMethod') {
 
      }
      return true;
   }
 
   private Boolean invokeInputParserPostInvokes(Map<String, Object> input,
         Map<String, Object> output, Map<String, Object> options) {
      String contextType = (String)input.get('ContextType');
      if(contextType == 'Account') {
 
      } else if(contextType == 'Assets') {
 
      } else if(contextType == 'User') {
 
      } else if(contextType == 'Contract') {
         contractContextInputParserPostHook(input, output, options);
      } else if(contextType == 'PaymentMethod') {
 
      }
      return true;
   }
 
   private Boolean contractContextInputParserPostHook(Map<String, Object>
         input, Map<String, Object> output, Map<String, Object> options) {
      ContextMapValue mapValue = (ContextMapValue)output.get('ContextValue');
      Map<String, Object> contextMap = (Map<String,
         Object>)TransactionContextUtils.get('ContextMap');
      Id contractId = (Id)contextMap.get('contractId');
      Set<String> PAYMENT_METHOD_STATUS = new Set<String> {'DA VALIDARE',
         'ATTIVO', 'VALIDATO', 'PENDING'};
      paymentMethods = [ SELECT Id, Payment_Status__c, vlocity_cmt__MethodType__c
         FROM vlocity_cmt__PaymentMethod__c WHERE Contract_Id__c = :contractId
         AND Payment_Status__c IN :PAYMENT_METHOD_STATUS];
      ContextListValue paymentMethodsValue = new ContextListValue();
      for(vlocity_cmt__PaymentMethod__c paymentMethod : paymentMethods) {
         String status = paymentMethod.Payment_Status__c;
         String method = paymentMethod.vlocity_cmt__MethodType__c;
         status = (status == null ? '' : status);
         method = (method == null ? '' : method);
         paymentMethodsValue.add(status+','+method);
      }
      mapValue.put('PaymentMethods', paymentMethodsValue);
      return true;
   }
}
```

## Creating a New Context Parser Interface and Implementation

The last step is to create an interface for the new context parser and write the implementation for it. For example, you could create an interface named PaymentMethodContextInterface and an implementation named PaymentMethodContextParser. Structure the new interface as follows:

**Type**

Loosely typed

**Triggered When**

Invoked by the ContextInputParser while processing the PaymentMethodContext.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301122e375">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301122e380">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d301122e375 ">
              <p style="margin-bottom:0;">public</p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d301122e380 ">
              <p style="margin-bottom:0;"> <code>vlocity_cmt.VOIInvoker.invokeMethod('PaymentMethodContextInterface', methodName, input, output, options);</code>
              </p>
            </td>
          </tr>
        </tbody>
      </table>

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: parseContextInput

- input: Map<String, Object>
- output: Map<String, Object> ContextValue
- options: Map<String, Object>

**Sample Implementation**

```
global class PaymentMethodContextParser implements vlocity_cmt.VlocityOpenInterface {
   global PaymentMethodContextParser() {}
   global Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; input,
         Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options) {
      if (methodName.equalsIgnoreCase('parseContextInput')) {
         return parseContextInput(input, output, options);
      }
      else {
         return false;
      }
   }
   private Boolean parseContextInput(Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output,
         Map&lt;String, Object&gt; options) {
      Boolean res = true;
      try {
         Map&lt;String, Object&gt; mapValue = (Map&lt;String, Object&gt;)output.get('ContextValue');
         Map&lt;String, Object&gt; contextMap = (Map&lt;String,
            Object&gt;)TransactionContextUtils.get('ContextMap');
         Id contractId = (Id)contextMap.get('contractId');
         Set&lt;String&gt; PAYMENT_METHOD_STATUS = new Set&lt;String&gt; {'DA VALIDARE',
            'ATTIVO', 'VALIDATO', 'PENDING'};
         paymentMethods = [ SELECT Id, Payment_Status__c, vlocity_cmt__MethodType__c 
            FROM vlocity_cmt__PaymentMethod__c WHERE Contract_Id__c = :contractId 
            AND Payment_Status__c IN :PAYMENT_METHOD_STATUS];
         ContextListValue paymentMethodsValue = new ContextListValue();
         for(vlocity_cmt__PaymentMethod__c paymentMethod : paymentMethods) {
            String status = paymentMethod.Payment_Status__c;
            String method = paymentMethod.vlocity_cmt__MethodType__c;
            status = (status == null ? '' : status);
            method = (method == null ? '' : method);
            paymentMethodsValue.add(status+','+method);
         }
         mapValue.put('PaymentMethods', paymentMethodsValue);
         output.put('ContextValue', mapValue);
      }
      catch(Exception e) {
         res = false;
      }
      return res;
   }
}
```
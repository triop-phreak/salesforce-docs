---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd52a0fcce71cab43092eb9376f97cf29aebec1aeedb761bdad7f3cbf2d1fc82
title: OpenInterface Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/apex/reference/ns-industries-clm/openinterface/apex-interface-industries-clm-openinterface.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/apex-interface-industries-clm-openinterface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa5a5c74f3ac750232f8ebf20a26d4b2b06e4bf4f75407367110e45fa52bf3e7
products:
  - Salesforce Contracts
---

# OpenInterface Interface

The `OpenInterface` provides user the capability to provide custom logic for task permitted by Salesforce.

## Namespace

[industries_clm](https://developer.salesforce.com/docs/revenue/clm-developer/apex-namespace-industries-clm.md)

-   **[OpenInterface Methods](#openinterface-methods)**  

-   **[OpenInterface Example Implementation](#openinterface-example-implementation)**  


## OpenInterface Methods

The following are methods for `OpenInterface`.

-   **[invokeMethod(var1, var2, var3)](#invokemethodvar1-var2-var3)**  


    Invokes method based on the use-case.


### `invokeMethod(var1, var2, var3)`

Invokes method based on the use-case.

#### Signature

`public Boolean invokeMethod(String var1, Map<String,Object> var2, Map<String,Object> var3)`



#### Parameters

**_var1_**

Type: String

Contains the name of the method that is supposed to be implemented from invoke method.

**_var2_**

Type: Map\<String,ANY>

Contains the inputs as per the use-case.

**_var3_**

Type: Map\<String,ANY>

Returns the output as per the use-case.

#### Return Value

Type: Boolean

true or false

## OpenInterface Example Implementation

This is an example implementation of the `industries_clm.OpenInterface` interface.


```apex
global class TestTF implements industries_clm.OpenInterface {
public Boolean invokeMethod(String methodName, Map<String, Object> request, Map<String, Object> outMap) {
Boolean success = true;
if (methodName == 'getDocumentTemplateList') {
getTemplateList(request, outMap);
}
return success;
} 
 
private void getTemplateList(Map < String, Object > inputMap, Map < String, Object > outMap) {
String contractId = (String) inputMap.get('contractId');
String usageType = (String) inputMap.get('usageType');
String billingCountry;
List<Contract> contractList = [SELECT BillingCountry, Id FROM Contract where Id = :contractId];
if(!contractList.isEmpty()) {
Contract contract = contractList.get(0);
billingCountry = contract.BillingCountry != null ? contract.BillingCountry : '';
}
List<DocumentTemplate> templist;
String objName = 'DocumentTemplate';
try {
if(billingCountry.equalsIgnoreCase('India')) {
templist = [select id, isActive, name, type, versionNumber from DocumentTemplate where IsActive=true and Type = 'MicrosoftWord' and Name like '%APAC%'
order by Name];
} else {
templist = [select id, isActive, name, type, versionNumber from DocumentTemplate where IsActive=true and Type = 'MicrosoftWord' order by Name];
}
} catch (Exception e) {
throw e;
}
if (tempList != null && tempList.size() > 0) {
outMap.put('documentTemplateList', tempList);
}
}
}
```


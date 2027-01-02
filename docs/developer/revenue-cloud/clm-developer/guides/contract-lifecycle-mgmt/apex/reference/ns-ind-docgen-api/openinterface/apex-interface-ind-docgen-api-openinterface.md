---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcfad0bb5795a3a2fe7565316f1ff93987eb7482eed9feaa3921e417fb3dc338
title: OpenInterface Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/apex/reference/ns-ind-docgen-api/openinterface/apex-interface-ind-docgen-api-openinterface.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/apex-interface-ind-docgen-api-openinterface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f5904ba40d1ad36040eddda9c0b0f70fb58e61bbada7dfa493eb4884d496c7f
products:
  - Salesforce Contracts
---

# OpenInterface Interface

The `OpenInterface` provides user the capability to provide custom logic for task permitted by Salesforce.

## Namespace

[ind_docgen_api](https://developer.salesforce.com/docs/revenue/clm-developer/apex-namespace-ind-docgen-api.md)

-   **[OpenInterface Methods](#openinterface-methods)**  

-   **[OpenInterface Example Implementation](#openinterface-example-implementation)**  


## OpenInterface Methods

The following are methods for `OpenInterface`.

-   **[invokeMethod(var1, var2, var3)](#invokemethodvar1-var2-var3)**  


    Invokes method based on the use-case.


### `invokeMethod(var1, var2, var3)`

Invokes method based on the use-case.

#### Signature

`public Boolean invokeMethod(String var1, Map<String,ANY> var2, Map<String,ANY> var3)`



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

This is an example implementation of the `ind_docgen_api.OpenInterface` interface.


```apex
global class TestTF implements ind_docgen_api.OpenInterface {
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


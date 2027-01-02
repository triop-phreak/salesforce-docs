---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f78b7aba2379cdaecdcfed67dec4017d9063961f72df21717c282b6e66f0a558
title: TPM_RTRPromoTypeFilter_AMS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-class-tpm-rtrpromotypefilter-ams.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-class-tpm-rtrpromotypefilter-ams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d873252e5c04d245f9442dddf27c65082a45815c661ef498c048637f62c0846a
products:
  - Consumer Goods
---

# TPM_RTRPromoTypeFilter_AMS

Sample of the TPM_RTRPromoTypeFilter_AMS class.


```nolang
public with sharing class TPM_RTRPromoTypeFilter_AMS implements System.Callable {
public class TPM_RTRPromotionsCallableException extends Exception {}
private static String userSalesOrgName = null;
//GET SF ID
static {
List<User> users = [SELECT cgcloud__Sales_Org__c FROM User WHERE Id = :String.escapeSingleQuotes(UserInfo.getUserId()) LIMIT 1];
userSalesOrgName = users[0].cgcloud__Sales_Org__c;
}
@testVisible private static List<Map<String, Object>> getPromotionTypes(String devname) {
String myCM;
```

1.  Query the custom metadata record based on the parameter, and then perform workarounds for the test classes.

    
    ```nolang
    //GET CUSTOM METADATA TYPE PROMO TYPE GROUPINGS (BASED ON ARGUMENT OF REPORT)
    if(!Test.isRunningTest()){
    TPM_RTRPromoTypes__mdt customMetaData = [SELECT Promo_Types__c FROM TPM_RTRPromoTypes__mdt WHERE DeveloperName = :devname LIMIT 1];
    myCM = customMetaData.Promo_Types__c;
    }
    //WORKAROUND FOR TESTCLASS (CUSTOM METADATA TYPE)
    else {
    myCM = devname;
    }
    ```

2.  From the custom metadata record, split the value of the `Promo_Types__c` field into individual values and then parse them into a new list type called groups.

    
    ```nolang
    List<String> splitGrouping = myCM.split(';');
    List<String> typeGroups = New List<String>();
    For(String item : splitGrouping){
    typeGroups.add(item.trim());
    }
    ```

3.  Create a new list that you can later use to store the value of `results = List<Map<String, Object>>`. You can also query promotion templates into another active list that has the same sales org as the user and whose name matches the values in the Groups list type.

    
    ```nolang
    List<Map<String, Object>> result = new List<Map<String, Object>>();
    List<cgcloud__Promotion_Template__c> prmTmpl = New List<cgcloud__Promotion_Template__c>();
    prmTmpl = [SELECT Id, Name FROM cgcloud__Promotion_Template__c WHERE cgcloud__Active__c = true AND cgcloud__Sales_Org__c = :userSalesOrgName AND Name IN :typeGroups];
    Map<String, String> outP = New Map<String, String>();
    ```

4.  Return the result.

    
    ```nolang
    for(cgcloud__Promotion_Template__c tmpl : prmTmpl){
    If(!outP.containsKey(tmpl.Name)){
    outP.put(String.valueOf(tmpl.Id), String.valueOf(tmpl.Name));
    }
    }
    for(String typeId : outP.keyset()){
    result.add(new Map<String, Object> {
    'label' => outP.get(typeId),
    'value' => typeId
    });
    }
    return result;
    }
    public Object call(String method, Map<String, Object> args) {
    return getPromotionTypes(method);
    }
    }
    ```



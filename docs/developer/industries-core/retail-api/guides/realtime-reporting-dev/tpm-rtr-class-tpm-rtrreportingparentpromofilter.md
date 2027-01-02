---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d09f7be30d93f7b9cc0ddb10d383eba8605408010a36f86086e52c9aafdb94d5
title: TPM_RTRReportingParentPromoFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-class-tpm-rtrreportingparentpromofilter.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-class-tpm-rtrreportingparentpromofilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85ba06300e4765652a235167d5e47b603a20114d2ba806d91dbc63c9ab232c5f
products:
  - Consumer Goods
---

# TPM_RTRReportingParentPromoFilter

Sample of the TPM_RTRReportingParentPromoFilter class.


```nolang
public with sharing class TPM_RTRReportingParentPromoFilter implements System.Callable {
public class TPM_RTRPromotionsCallableException extends Exception {}
private static List<User> users = [SELECT cgcloud__Sales_Org__c FROM User WHERE Id = :String.escapeSingleQuotes(UserInfo.getUserId()) LIMIT 1];
private static String userSalesOrgName = users[0].cgcloud__Sales_Org__c;
```

1.  Create a new list that you can later use to store the value of `results = List<Map<String, Object>>`.

    
    ```nolang
    @TestVisible private static List<Map<String, Object>> getParentPromotion() {
    List<Map<String, Object>> result = new List<Map<String, Object>>();
    ```

2.  Query the Promotion object on all records templates that have the `CustomerEvents` picklist value selected on the `TPM_Promo_Type_ControlView__c` field for the appropriate sales org ad user.

    
    ```nolang
    List<cgcloud__Promotion__c> prmTmpl = [SELECT ID, Name, cgcloud__Slogan__c , cgcloud__Anchor_Account__c,cgcloud__Anchor_Account__r.Name,cgcloud__Promotion_Template__r.cgcloud__Description__c,cgcloud__Promotion_Template__r.cgcloud__Sales_Org__c,cgcloud__Promotion_Template__r.TPM_Promo_Type_ControlView__c FROM cgcloud__Promotion__c WHERE cgcloud__Promotion_Template__r.TPM_Promo_Type_ControlView__c ='CustomerEvent' and cgcloud__Promotion_Template__r.cgcloud__Sales_Org__c =: userSalesOrgName ];
    Map<ID, String> outP = New Map<ID, String>();
    for(cgcloud__Promotion__c templ : prmTmpl){
    If(!outP.containsKey(templ.ID)){
    outP.put(String.valueOf(templ.Id), String.valueOf(templ. cgcloud__Slogan__c));
    }
    }
    ```

3.  Return the list.

    
    ```nolang
    for(String statusTo : outP.keyset()){
    result.add(new Map<String, Object> {
    'label' => outP.get(statusTo),
    'value' => statusTo
    });
    }
    system.debug(json.serialize(result));
    return result;
    }
    public Object call(String method, Map<String, Object> args) {
    return getParentPromotion();
    }
    }
    ```



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3d102d1289f8d01c69acaef22be09615550f95d02f45c07da1124ead67923ab
title: Example Custom Record Id Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_example_custom_record_id_class_31755.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_example_custom_record_id_class_31755.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 088578eae55fb724dc07c236683f52494f503663ee23f220103ba9ebd836ea1d
description: When you configure a Relationship Graph Use the Vlocity Graph Component Editor, by default the Vlocity Graph component uses the Id of the record associated with the page as the root object. You can use an Apex class to provide a different record Id.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Example Custom Record Id Class

When you configure a Relationship Graph Use the Vlocity Graph Component Editor, by default the Vlocity Graph component uses the Id of the record associated with the page as the root object. You can use an Apex class to provide a different record Id.

This Apex class must:

- Implement VlocityOpenInterface2
- Accept input through the options parameter
- Return a recordId parameter with a value that is valid for one of the node types in the graph

The following example class meets the minimum requirements. It invokes a query that returns the AccoundId associated with the input contextRecordId, which is an InteractionId.

```
global with sharing  class RelGraphInteractionObject implements vlocity_cmt.VlocityOpenInterface2 {

    global Boolean  invokeMethod(String methodName,Map<String,Object> inputMap, 
        Map<String,Object> outputMap, Map<String,Object> options)
    {
        if(methodName == 'CustomRecordMethod') return CustomRecordMethod (inputMap, outputMap, options);
        return false;
    }
   
    private Boolean  CustomRecordMethod(Map<String, Object> inputMap, Map<String, Object> outputMap, Map<String, Object> options) {
       String InteractionId = (String) options.get('contextRecordId');
       String AccountId = [SELECT Id, vlocity_cmt__AccountId__c FROM vlocity_cmt__CustomerInteraction__c WHERE Id = :InteractionId LIMIT 1].vlocity_cmt__AccountId__c;
       outputMap.put('recordId', AccountId);
       return true;
    }
}
```

The graph passes information to the options parameter of the class in the following format. The contextRecordId is the Id of the record associated with the page. The contextRecordId is empty if the page has no context record. You must supply both the contextRecordId and the graphId even if the class doesn't use them.

```
{ contextRecordId: 0032E00002RZMNgQAP, graphId: 0032E00002RZMNgQAP } 
```

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

Use the options parameter to pass information to the class. Most classes accept information via the inputMap, but classes of this type are an exception.

Here is the required format of the output passed back to the graph:

```
{ recordId: 0032E00002RZMNgQAP }
```
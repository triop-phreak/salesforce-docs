---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84ccb76a8da081e092aa736120e7e4e50ff96962fd85170dbcef9cc9c10f8603
title: Create the Omnistudio Data Mapper Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_the_dataraptor_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_dataraptor_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b08ca67939232f1b05b3fa816fb6ccb11a0b49609b61be5a5ec80beb8416dc6
description: Migrate OrchestrationItemDefinition components, create the Vlocity Data Bundles for the Google Ad Manager orchestration items to work.
products:
  - Media
release: "264"
---
# Create the Omnistudio Data Mapper Bundle

Migrate OrchestrationItemDefinition components, create the Vlocity Data Bundles for the Google Ad Manager orchestration items to work.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To create the required Data Mapper bundles in your org, in an anonymous window in the Developer Console, run this apex script .

```
List<String> drBundleNameList = new List<String>{'GAMUpdateLineItemJsonToXmlRequest', 'GAMUpdateLineItemJsonToJsonRequest', 'GAMResumeOrderRequest', 'GAMPauseOrderRequest', 'GAMCreateOrderResponse', 'GAMCreateOrderRequest', 'GAMCreateLineItemResponse', 'GAMCreateLineItemJsonToJsonRequest', 'GAMCreateLineItemJsonToXmlRequest', 'GAMApproveOrderRequest', 'GAMActivateLineItemRequest', 'GAMArchiveLineItemRequest'};
Map<String, Integer> drBundleMap = new Map<String, Integer>();
for(String s : drBundleNameList) {
    drBundleMap.put(s, 1);
}
List<SObject> drBundleList = [Select id, name FROM vlocity_cmt__DRBundle__c Where Name IN :drBundleNameList];
if(drBundleList.size() != 0) {
    for(SObject drBundle : drBundleList) {
        String name = (String) drBundle.get('Name');
        drBundleMap.remove(name);
    }
}

if(drBundleMap.size() != 0) {
    List<SObject> drBundleToBeInserted = new List<SObject>();
    for(String drName : drBundleMap.keySet()) {
        vlocity_cmt__DRBundle__c obj = new vlocity_cmt__DRBundle__c(Name = drName, vlocity_cmt__InterfaceObject__c = drName, vlocity_cmt__DRMapName__c = drName);
        drBundleToBeInserted.add(obj);
    }
    try {
        insert drBundleToBeInserted;
        System.debug('Successfully inserted DR bundles: ' + drBundleMap.keySet());      
    } catch(Exception e) {
        System.debug('Insertion failed with exception: ' + e);
    }
  
} else {
    System.debug('All DR Bundle records are already present!');
}
```

The script creates the required Data Mapper bundles in your org. To confirm that the script ran successfully, from the App Launcher, search for Vlocity Data Mapper Bundles, and click Vlocity Data Mapper Bundles. If the script ran successfully, these Data Mapper bundles should be in your org:

- GAMUpdateLineItemJsonToXmlRequest
- GAMUpdateLineItemJsonToJsonRequest
- GAMResumeOrderRequest
- GAMPauseOrderRequest
- GAMCreateOrderResponse
- GAMCreateOrderRequest
- GAMCreateLineItemResponse
- GAMCreateLineItemJsonToXmlRequest
- GAMCreateLineItemJsonToJsonRequest
- GAMApproveOrderRequest
- GAMArchiveLineItemRequest
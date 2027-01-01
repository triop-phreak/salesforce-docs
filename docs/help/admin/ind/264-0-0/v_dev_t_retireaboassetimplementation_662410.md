---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f165e8e9557282308e91952823d3f486f26790e3ba045e43c1eca843d42ec091
title: RetireABOAssetImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_retireaboassetimplementation_662410.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_retireaboassetimplementation_662410.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64224571a4b9dffbcb3b8d31ffac2479a27152366ea104839b9016ec6bcf7ce6
description: Change the provisioning status of the existing asset to Retired and creates a new asset with the Active provisioning status.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# RetireABOAssetImplementation

Change the provisioning status of the existing asset to Retired and creates a new asset with the Active provisioning status.

**Interface**

ABOAssetInterfaceABOAssetInterface

**Sample Code**

```
global with sharing class RetireABOAssetImplementation  implements GlobalInterfaces.ABOAssetInterface{
   global sObject createAsset(Map<String, Object> input) {
   return null;
}
global Map<String, Object> getAssetList(Map<String, Object> input) {
   Map<String, Object> outputMap = new Map<String, Object>();
   List<Asset> assetList;
   List<String> assetRefList = (List<String>)input.get('assetReferenceIdList');
   system.debug('assetReferenceIdList is :: '+assetRefList);
   if(assetRefList != null && assetRefList.size() > 0){
      assetList = [Select Name, ProvisioningStatus__c from Asset where AssetReferenceId__c IN: assetRefList];
      system.debug('Asset List is in RETIRE :: '+assetList);
      if(assetList != null && assetList.size() > 0)
      {
         for(Asset a: assetList)
         {
            if(a.ProvisioningStatus__c == 'Active') //There should be only one asset in the Active Status
            a.ProvisioningStatus__c = 'Retired';
         }
         update assetList;
         outputMap.put('assetList', assetList);
         }
      }
   return outputMap;
   }
}
```

**Related Implementations**

DefaultABOAssetImplementationDefaultABOAssetImplementation
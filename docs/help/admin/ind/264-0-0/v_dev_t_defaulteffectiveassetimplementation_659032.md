---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 989021e8bb9d0c6724cbad69ea77053dc397a96f5652a5f1690cbd936de8b871
title: DefaultEffectiveAssetImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaulteffectiveassetimplementation_659032.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaulteffectiveassetimplementation_659032.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3af639d5950405e72d71f99841f86c33e7196cb00ad31b9db4d709ab1c08804
description: Provides a way to filter disconnected assets based on any field to indicate the disconnected assets and the disconnected dates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultEffectiveAssetImplementation

Provides a way to filter disconnected assets based on any field to indicate the disconnected assets and the disconnected dates.

**Interface**

VlocityOpenInterface

**Sample Code**

```
private Boolean getEffectiveAssets(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
   try{
      String disconnectField = (String)input.get('disconnectField');
      String disconnectDate = (String)input.get('disconnectDate');
      String query = ' AND ( '+ disconnectField + ' = NULL OR '+ disconnectField  +' >'+ disconnectDate +' ) ';
      output.put('effectiveAssetFilterQuery', query);
      return true;
   }catch(Exception e){
      Logger.err(e);
   }
   return false;
}
```

**Related Implementations**

None
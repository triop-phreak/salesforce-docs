---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afa55a3aeb736a94a6b2d4a70211a7650a7b5520075b7745344d0cbdf080326a
title: ConnectApi Utilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/connectapi-utilities.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/connectapi-utilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a47faad1866bcc3da4821e15b6d8f9cc95fca0769a993458dfe46e1791039a9
products:
  - Salesforce Platform
---

# `ConnectApi` Utilities

The `ConnectApi` namespace contains a utility class.

|Utility|Description|
|-------|-----------|
|`ConnectApi.ConnectUtilities.unwrapApexWrapper()`|Unwraps obfuscated, Apex-wrapped objects into known types such as `Map<String, Object>`. Example from Apex Debug log: `core.connect.apex.ApexMapWrapper@7270879d`|

## Example

This example calls [`getManagedContentForSite(siteId, contentKeyOrId, showAbsoluteUrl)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/classes/apex-connectapi-managedcontentdelivery-static-methods.md#getmanagedcontentforsitesiteid-contentkeyorid-showabsoluteurl) to get a custom content type with an image reference and uses the `ConnectApi.ConnectUtilities.unwrapApexWrapper()` utility.


```apex
ConnectApi.ManagedContentDeliveryDocument res = 
    ConnectApi.ManagedContentDelivery.getManagedContentForSite ('0DMXXXXXXXXXXXXXXX','MCLXXXXXXXXXXXXXXXXXXXXXXXXX',true);

//before contentBody field ApexWrapper is unwrapped 
system.debug(res.contentBody); 

//unwrap contentBody field in res
Map<String,Object> contentBody = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(res.contentBody);

//after contentBody field ApexWrapper is unwrapped, but image field still wrapped
system.debug(contentBody);

//before image field ApexWrapper is unwrapped 
system.debug(contentBody.get('Image')); 

//unwrap Image field in contentBody
Map<String,Object> Image = (Map<String,Object>)ConnectApi.ConnectUtilities.unwrapApexWrapper(contentBody.get('Image'));

//after image field ApexWrapper is unwrapped 
system.debug(Image); 

//replace wrapped primary_image in contentBody with unwrapped version
contentBody.put('Image', Image);

//after contentBody field ApexWrapper is unwrapped, with image field also unwrapped
system.debug(contentBody);
```


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74ca486db2737826124363dfdae5383275cf0423ecd83ee7befc6fc730aecb5c
title: Object Type Version Mapping to Products Using Apex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_map_object_type_version_to_products_using_apex_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_map_object_type_version_to_products_using_apex_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1846a0db91c746f331f939f333cb43beda69eaa315008315648d1158e1e14b4e
description: Propagate object type version changes to multiple products by running Apex code in the developer console.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Object Type Version Mapping to Products Using Apex

Propagate object type version changes to multiple products by running Apex code in the developer console.

In this example Apex code, we're mapping an object type version with ID 'a2K5w000002NNo5' to two products. The first product has the product ID '01t5w00000GbymmAAB' and the second product has the product ID '01t5w00000GbymnAAB'. This code maps the object type version to the two products. New versions are created for products that are in Draft/Released status when the CreateVersionForReleasedOnly parameter is set to false. New versions are created for products that are in Released status and existing draft status products are updated with the mapped Object type when the CreateVersionForReleasedOnly parameter is set to true. Both the products have version label 'v2'.

```
Map<String,Object> inputs = new Map<String, Object>();
Map<String,Object> output = new Map<String, Object>();
Map<String,Object> options = new Map<String, Object>();
List<Object> entityList = new List<Object>();
Map<String, Object> epcRequestMap = new Map<String, Object>();
Map<String, Object> entityMap1 = new Map<String, Object>();
Map<String, Object> entityMap2 = new Map<String, Object>();
Map<String, Object> entityInfoMap1 = new Map<String, Object>();
Map<String, Object> entityInfoMap2 = new Map<String, Object>();

//Entity 1
entityMap1.put('Id', '01t5w00000GbymmAAB'); // Existing Id of Prod2 v1
entityMap1.put('vlocity_cmt__VersionLabel__c', 'v2'); // New version label
entityMap1.put('vlocity_cmt__ObjectTypeId__c', 'a2K5w000002NNo5'); // Obj v2
entityInfoMap1.put('entity', entityMap1);
entityList.add(entityInfoMap1);

//Entity 2
entityMap2.put('Id', '01t5w00000GbymnAAB'); // Existing Id of Prod2 v1
entityMap2.put('vlocity_cmt__VersionLabel__c', 'v2'); // New version label
entityMap2.put('vlocity_cmt__ObjectTypeId__c', 'a2K5w000002NNo5'); // Obj v2
entityInfoMap2.put('entity', entityMap2);
entityList.add(entityInfoMap2);

epcRequestMap.put('entities', entityList);

Map<String, Object> auxMap = new Map<String, Object>();
auxMap.put('CreateVersionForReleasedOnly', false);
epcRequestMap.put('auxiliaryMap', auxMap);


inputs.put('epcRequest', epcRequestMap);

Object result = vlocity_cmt.ProductConsoleControllerV2.invokeMethod('createVersionProduct2', JSON.serialize(inputs));
```

The system notifies the org user via email when the batch job to propagate the object type version changes to all or selected products begins. The system sends another email when the job is completed. The CSV file attached with the completion email has details of the object type version mapping status of the selected products.

If you start a map version job for an object type version, wait for the job to end before mapping the same object type version to other products.
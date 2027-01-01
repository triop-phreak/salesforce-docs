---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b0ad914e26822fcea56e5ef71b9c0415f4c6cf1d68a2ed3eb941bbef449d448
title: DefaultProductValidationServiceImpl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultproductvalidationserviceimpl_660081.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductvalidationserviceimpl_660081.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc7e941dfdcfce10132e909d7e0d52f5b2a8b90644cc67c47b99c39f58c6e768
description: Validate product attributes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultProductValidationServiceImpl

Validate product attributes.

**Interface**

VlocityOpenInterface

**Sample Code**

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

To Select All Product Entries From an Org

```
DefaultProductValidationServiceImpl p = new DefaultProductValidationServiceImpl();
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
String methodName = 'validateProduct';
p.invokeMethod(methodName, input, output, null);
```

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

To Select Products From a Particular Price Book

```
DefaultProductValidationServiceImpl p = new DefaultProductValidationServiceImpl();
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
String methodName = 'validateProduct';
String query = ' Product2.Name like \'InvalidProd%\''; // fields should be fields of PricebookEntry
// params
input.put('Query', query);
p.invokeMethod(methodName, input, output, null);
```

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

To Select a Product Using Query Conditions

```
DefaultProductValidationServiceImpl p = new DefaultProductValidationServiceImpl();
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
String methodName = 'validateProduct';
String query = ' Product2.Name like \'InvalidProd%\''; // fields should be fields of PricebookEntry
// params
input.put('Query', query);
p.invokeMethod(methodName, input, output, null);
```

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

To Select a Product From the Price Book Using Some Conditions

```
DefaultProductValidationServiceImpl p = new DefaultProductValidationServiceImpl();
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
String methodName = 'validateProduct';
String query = ' Product2.Name like \'InvalidProd%\'';
// params
input.put('Pricebook2Id', '01s280000097vL8AAI');
input.put('Query', query);
input.put('Operator', 'OR'); //pass 'And' or 'Or' if pricebook2Id and Query both are passed.
p.invokeMethod(methodName, input, output, null);
```

**Related Implementations**

None
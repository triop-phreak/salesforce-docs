---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6cb8c8f58921b85c6ae023a37dc2451627f46abd059ef28e49b8d4f10d594ed
title: XLIMergeService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_xlimergeservice_663289.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xlimergeservice_663289.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9dace56258c6769c373081dd23d316d803203605a6e01546f6617d97658357f
description: Merge opportunity, order, and quote line items. The XLIMergeService implementation supports mergeRoots, mergeItemsToRoot, mergeFromParent, and mergeRootsInParent.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# XLIMergeService

Merge opportunity, order, and quote line items. The XLIMergeService implementation supports mergeRoots, mergeItemsToRoot, mergeFromParent, and mergeRootsInParent.

XLIMergeService is an implementation of VlocityOpenInterface. Even though it is global, it is not published and you cannot modify it. This service takes a list of two line items and merges them using a merge-sort. The implementation performs the following actions:

1. Queries the source list by SourceKeyField.
2. Sorts the items by the SourceLineNumber field.
3. Queries the target list by TargetKeyField.
4. Sorts the target line items by TargetLineNumber.
5. Uses SourceMatchKey in source items to match them with target items using the TargetKeyField.
6. After the merge is complete, the implementation invokes XLIMergeHandler.

**Interface**

VlocityOpenInterface

**Method Names**

XLIMergeService implements invokeMethod with these method names.

mergeRootsInParent

The source and target items are part of the same object under a root line item. They differ by ProvisioningStatus (Active or New). The method takes the following arguments:

- ObjectName
    
    The name of the object
- ProvisionStatusField
    
    The provisioning field to query

mergeItemsToRoot

Similar to mergeRoots, but on the same object

mergeFromParent

Source and target items are of the same object under different root items. The result is merged to the source. The method takes the following arguments:

- ObjectName
    
    The name of the object
- ProvisionStatusField
    
    The provisioning field to query

mergeRoots

The source and target items can be any two different line items.

**Common Arguments**

All of the methods listed here take the following arguments:

- SourceKeyField
    
    The field in the source line item to query, usually the header ID
- SourceMatchKey
    
    The field in the source object to link with the target object
- SourceLineNumber
    
    The line number field by which to sort in the source object
- TargetMatchKey
    
    The key in the target line item to query, usually the header ID
- TargetLineNumber
    
    The line number field by which to sort in the target object
- TargetKeyField
    
    The field in the target object to link to the source object

**Sample Code**

None. Although the class is global, the service is for internal use only.

**Related Implementations**

- XLIBatchValidationConfiguration
- DefaultXLIMergeHandlerImplementation
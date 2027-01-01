---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8e4227d387eddd9c6ce81b6da17b7a167f79c11f6d8923ebc7e48e4e2ac43e1
title: Guidelines for Adapting References to RootItemId__c and ParentItemId__c
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_guidelines_for_adapting_references_to_rootitemid__c_and_parentitemid__c.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_guidelines_for_adapting_references_to_rootitemid__c_and_parentitemid__c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3346defd3f6f4d74750237bcc6d510b18c744a1a7ceffbe6e2101ddc65ff44c
description: If the checks described in the previous section identify areas that need modification, then you need to adjust the custom code. The specific cases that need adjusting are those in which the values taken from the RootItemId__c and ParentItemd__c fields are treated as Salesforce IDs. If the values are treated strictly as strings and never compared to any other Salesforce ID value, then the code may still execute without modification.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Guidelines for Adapting References to RootItemId\_\_c and ParentItemId\_\_c

If the checks described in the previous section identify areas that need modification, then you need to adjust the custom code. The specific cases that need adjusting are those in which the values taken from the `RootItemId__c` and `ParentItemd__c` fields are treated as Salesforce IDs. If the values are treated strictly as strings and never compared to any other Salesforce ID value, then the code may still execute without modification.

However, if the specific case has passed the tests in the previous section then it likely identifies code that needs modification.

Here are some additional tests that can confirm the if code needs modification:

- A value taken from `RootItemId__c` or `ParentItemId__c` is cast to a Salesforce ID value, for example, `Id rootId = (Id) someChildSObject.get(‘vlocity_cmt__RootItemId__c’)`.
- A value taken from `RootItemId__c` or `ParentItemId__c` is referenced in a SOQL statement where it is compared to other Salesforce ID values, for example, `String parentProductName = [SELECT Product2.Name FROM OrderItem WHERE Id = :myChildOrderItem.vlocity_cmt__ParentItemId__c];`.

If the following condition is true, then, despite passing the checks in the previous section, the custom code may not need modification.

The value taken from `RootItemId__c` or `ParentItemId__c` field is treated only as a string value and is never compared to a Salesforce ID. For example, a value is fetched from one of these fields and used in a map as a unique key field of type String. The keys in the map are compared only to other `RootItemId__c` and `ParentItemId__c` fields in the same container and never mapped to nor compared with Salesforce ID values.

Once you have identified custom code that must be changed, remember to maintain compatibility with earlier releases in the modified logic.

**Maintain Compatibility with Previous Releases**

The ParentItemId\_\_c and RootItemId\_\_c fields are populated for new records created when the master GUID switch is enabled. However, there is no way to instantaneously convert all existing records. Therefore, even if your organization intends to convert all legacy records using the provided conversion procedure, you should allow for the possibility that your custom code could be operating on legacy records that have not been converted.

This means, in practice, a given container, such as Account, Quote, Order, or Opportunity, can contain either updated records using AssetReferenceId\_\_c values in ParentItemId\_\_c and RootItemId\_\_c (new records) or Salesforce IDs in those fields (legacy records). There can never be a mix of such types within the same container, so you only need to test one record to determine the style that is in effect if you’ve retrieved the line items by reference to the container ID (i.e., selected all assets from an account).

**Identifying the ParentItemId\_\_c and RootItemId\_\_c style for the current container**

As noted in the previous section, any given container could be using AssetReferenceId\_\_c values or Salesforce ID values within the ParentItemId\_\_c and RootItemId\_\_c fields of the contained line items. In general, custom code that needs to be modified will need to determine which type of style is in use to successfully navigate the hierarchy.

Here is the recommended way to check for which style is in use:

1. Obtain a root item with at least the Id, AssetReferenceId\_\_c, and RootItemId\_\_c fields populated.
    
    - You can identify a root line item by testing for ParentItemId\_\_c = null.
    - Your custom code may have already fetched or otherwise obtained a root line item. If so, it’s recommended for performance reasons to leverage the existing sobject if possible rather than perform a separate fetch for this purpose.
2. Compare the ID value as a string to the RootItemId\_\_c value. If they are the same, then the current container is using legacy Salesforce IDs. Otherwise, the container is using the newer AssetReferenceId\_\_c values.
    
    Here is an example of code that, given a list of sobjects from a single container, can identify which value style is in use. A requirement of the input list is that at least one root line item must be present. This is guaranteed if, for instance, the line items represent the complete contents of the container. If there was an error detected in the input sobject list, the code returns null. Otherwise, it returns true if the container is using AssetReferenceId\_\_c values and false if not using AssetReferenceId\_\_c values. The example makes use of a second method that accepts a root line item as input. This can also be useful for special cases where the root line item has already been identified.
    
    ```
    public Boolean isContainerUsingGuids(List<SObject> lineItemList)
    {
        SObject rootLineItem = null;
        for (SObject currentLineItem : lineItemList)
        {
            if
    (currentLineItem.get('vlocity_cmt__ParentItemId__c') 
                 == null)
            {
                rootLineItem = currentLineItem;
                break;
            }
        }
        if (rootLineItem == null)
        {
            // error - no root item supplied
            return null;
        }
        return
    isRootLineItemUsingGuids(rootLineItem);
    }
    public Boolean isRootLineItemUsingGuids(SObject rootLineItem)
    {
        String rootIdValueAsString = (String) rootLineItem.Id;
        if (rootIdValueAsString == null)
        {
            // error - the id field is not opulated.
            return null;
        }
        String rootRootItemIdAsString = 
            (String) rootLineItem.get('vlocity_cmt__RootItemId__c');
        return (rootIdValueAsString != rootRootItemIdAsString);
    }
    ```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b414c87372212aad89b362410e109d8ad985ea1373870bd49647abc4f9ecb6e5
title: DefaultPricebookDefaultImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultpricebookdefaultimplementation_659723.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultpricebookdefaultimplementation_659723.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 466f8c6e793fbbd917bce7dc890f918238e1775770bbf8ee3f966eb4379f42a1
description: Defines a default price book ID.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultPricebookDefaultImplementation

Defines a default price book ID.

The logic is as follows:

1. Check for the context in which the implementation is called.
2. Look for any active price book that has been set as the default in that category.
3. If an active price book is found, return the price book ID as defaultPricebookId in outputMap.
4. If an active price book is not found, look for the default price book set for the org.
5. If it finds a default price book, return that price book ID as defaultPricebookId in outputMap.
6. If it does not find a default price book, return null.

**Interface**

VlocityOpenInterface

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, defaultPricebookId

inputMap

Required

Type: contextsObject

A one key/value pair that can have the value opportunity, order, or quote

**Sample Code**

```
global with sharing class DefaultPricebookDefaultImplementation implements VlocityOpenInterface
{
   global Boolean invokeMethod(string methodName, Map<string, object> input, Map<string, object> output, Map<string, object> options)
   {
      if(methodName.equals('getDefaultPricebookId'))
      {
         return getDefaultPricebookId(input, output, options);
      }
      return false;
   }
   private Boolean getDefaultPricebookId(Map<string, object> inputMap, Map<string, object> outputMap, Map<string, object> optionsMap)
   {
      try
      {
         if(inputMap.get('contextSObject') == null)
         {
            return false;// we can send org default though here
         }
         string ctxSObj = (string)inputMap.get('contextSObject');
         Id pbId = getDefaultPricebookIdInContext(ctxSObj);
         outputMap.put('defaultPricebookId', pbId);
         return true;
      }
      catch(Exception e)
      {
      }
      return false;
   }
   private Id getDefaultPricebookIdInContext(string contextObj)
   {
      Id pbId = null;
      try
      {
         string query = 'select Id, {0} from Pricebook2 where ( {1} = true or isDefault__c = true) and isActive=true limit 2';
         string defaultFieldName = '';
         List<string> conext = new  List<string>();
         if(contextObj.equals('Opportunity'))
         {
            conext.add('IsOpportunityDefault__c');
            conext.add('IsOpportunityDefault__c');
            defaultFieldName = 'IsOpportunityDefault__c';
         }
         else if(contextObj.equals('Order'))
         {
            conext.add('IsOrderDefault__c');
            conext.add('IsOrderDefault__c');
            defaultFieldName = 'IsOrderDefault__c';
         }
         else if(contextObj.equals('Quote'))
         {
            conext.add('IsQuoteDefault__c');
            conext.add('IsQuoteDefault__c');
            defaultFieldName = 'IsQuoteDefault__c';
         }
         query = string.format(query, conext);
         List<sObject> tempPbs = Database.query(query);
         system.debug(tempPbs + '------------------');
         if(tempPbs != null)
         {
            if(tempPbs.size() == 1)// any one of org / object default is set to true.
            {
               pbId = (Id)tempPbs.get(0).get('Id');
            }
            else if(tempPbs.size() == 2)// both of org & object is set true.we look for context object only
            {
               for(sObject s: tempPbs)
               {
                  if((Boolean)s.get(defaultFieldName))
                  {
                     pbId = (Id)s.get('Id');
                  }
               }
            }
         }
      }
      catch(Exception e)
      {
      }
      return pbId;
   }
}
```

**Related Implementations**

None
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dccaf3d8dcd6ef019c3575a67aa3f0b832e085bcc06a5df92be43dea2de6497a
title: GetConditionalTemplateSectionsInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getconditionaltemplatesectionsinterface_653619.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getconditionaltemplatesectionsinterface_653619.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba377f588f6dbdf3fb8f6a22e77e36bf1a1e6d3e7816653ec4b907e0a88139da
description: Contract template sections can have conditions or products associated with them. When applying a template to a contract document, the system can dynamically get those sections using the GetConditionalTemplateSectionsInterface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetConditionalTemplateSectionsInterface

Contract template sections can have conditions or products associated with them. When applying a template to a contract document, the system can dynamically get those sections using the GetConditionalTemplateSectionsInterface.

**Type**

Loosely typed

**Triggered when**

The GetConditionalTemplateSectionsInterface is triggered when a contract document is created and a document template is associated with the contract document.

**Called In**

The `DocumentUtilityService` class getConditionalSections method calls GetConditionalTemplateSectionsInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d391405e68">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d391405e74">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d391405e68 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d391405e74 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetConditionalTemplateSectionsDefaultGetConditionalTemplateSections implementation gets the conditional template sections based on the products in the contract line items. It also gets the unconditional template sections.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method name to execute, getConditionalTemplateSections

allSections

Provided

Type: Map<Id>

All sections available for the template, for example:

```
Map<Id, DocumentTemplateSection__c> sectionsMap = (Map<Id, DocumentTemplateSection__c>) inputMap.get('allSections');
```

items

Provided

Type: List<sObject>

Contract line items, for example:

```
(List<SObject>) inputMap.get('items');
```

contextId

Provided

Type: Id

The contract ID, for example:

```
Id contextId = (Id) inputMap.get('contextId');
```

**Output Parameters**

qualifiedSections

Required

Puts qualified contract sections into an output map, for example:

```
outMap.put('qualifiedSections', qualifiedSections);
```

**Sample Implementation**

```
global with sharing class CustomGetConditionalTemplateSections implements vlocity_cmt.VlocityOpenInterface
{
   public Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      if(methodName == 'getConditionalTemplateSections') 
      {
      getConditionalTemplateSections(inputMap, outMap, options);
      }
   return success;
   }
   private void getConditionalTemplateSections(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      List<vlocity_cmt__DocumentTemplateSection__c> qualifiedSections = new  List<vlocity_cmt__DocumentTemplateSection__c>();
      Map<Id, vlocity_cmt__DocumentTemplateSection__c> sectionsMap = (Map<Id, vlocity_cmt__DocumentTemplateSection__c>)inputMap.get('allSections');
      List<SObject> items = (List<SObject>)inputMap.get('items');
      Id contextId = (Id)inputMap.get('contextId');
      boolean hasConditionalSection = hasConditionalSection(sectionsMap);
      if(hasConditionalSection)
      {
         List<Id> productIds = getProductIds(items);
         List<vlocity_cmt__DocumentTemplateSectionCondition_c> productSections = [SELECT
         Product2Id__c,
         DocumentTemplateSectionId__c
         FROM
         vlocity_cmt__DocumentTemplateSectionCondition_c
         WHERE
            DocumentTemplateSectionId__c in: sectionsMap.keySet()
         ORDER BY
            DocumentTemplateSectionId__c
         LIMIT 10000];
         if(productSections != null && productSections.size() > 0)
         {
            Map<Id, Map<Id, string>> conditionMap = new  Map<Id, Map<Id, string>>();
            //construct section and product maps
            for(DocumentTemplateSectionCondition__c productSection: productSections)
            {
               Id sectionId = productSection.DocumentTemplateSectionId__c;
               Id productId = productSection.Product2Id__c;
            if(conditionMap.get(sectionId) == null)
            {
               Map<Id, string> productMap = new  Map<Id, string>();
               productMap.put(productId, 'Yes');
               conditionMap.put(sectionId, productMap);
            }
            else
            {
               Map<Id, string> productMap = conditionMap.get(sectionId);
               productMap.put(productId, 'Yes');
            }
         }
         //exclude the conditional sections not qualified
         for(Id sectionId: sectionsMap.keySet())
         {
            //if the section is not part of any condition, it is qualified
            if(conditionMap.get(sectionId) == null)
            {
               qualifiedSections.add(sectionsMap.get(sectionId));
            }
            //if it is part of some condition, check products
            else
            {
               Map<Id, string> productMap = conditionMap.get(sectionId);
               for(Id prodId: productIds)
               {
                  //only need to qualify one product
                  if(productMap.get(prodId) == 'Yes')
                  {
                     qualifiedSections.add(sectionsMap.get(sectionId));
                     break;
                  }
               }
            }
         }
      }
   }
   //else all sections are qualified
   else
   {
      for(Id sectionId: sectionsMap.keySet())
      {
         qualifiedSections.add(sectionsMap.get(sectionId));
      }
      }
      outMap.put('qualifiedSections', qualifiedSections);
   }
   private static boolean hasConditionalSection(Map<Id, vlocity_cmt__DocumentTemplateSection__c> sectionsMap)
   {
      for(Id sectionId: sectionsMap.keySet())
      {
         vlocity_cmt__DocumentTemplateSection__c section = sectionsMap.get(sectionId);
         if(section.CountOfSectionConditions_c != null && section.CountOfSectionConditions_c > 0)
         {
            return true;
         }
      }
      return false;
   }
   private static List<Id> getProductIds(List<SObject> items)
   {
      List<Id> pricebookEntryIds = new  List<Id>();
      string nameSpaceprefix = 'vlocity_cmt__';
      List<Id> prodIds = new  List<Id>();
      if(items != null && items.size() > 0)
      {
         Schema.SObjectType itemObjType = Id.valueOf(items[0].Id).getSObjectType();
         string itemObjName = itemObjType.getDescribe().getName();
         //for ContractLineItem, the Product2Id__c is always populated
         for(Sobject item: items)
         {
            if(itemObjName == nameSpaceprefix + 'ContractLineItem__c')
            {
               prodIds.add((Id)item.get(nameSpaceprefix + 'Product2Id__c'));
            }
            //else if opty/quote/order standard object
            else if(!itemObjName.contains('__c'))
            {
               pricebookEntryIds.add((Id)item.get('PricebookEntryId'));
            }
         }
         //only when needed, query pricebookentryList to get productId
         if(pricebookEntryIds != null && pricebookEntryIds.size() > 0)
         {
            AggregateResult[] pricebookEntryList = [SELECT
            Product2Id
            FROM
               PricebookEntry
            WHERE
               Id in: pricebookEntryIds
            ORDER BY
               Product2Id];
            if(pricebookEntryList != null && pricebookEntryList.size() > 0)
            {
               for(AggregateResult pbe: pricebookEntryList)
               {
                  prodIds.add((Id)pbe.get('Product2Id'));
               }
            }
         }
      }
      return prodIds;
   }
}
```
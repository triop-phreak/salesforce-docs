---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d125e4940cc0658c2c8f116b52e3d359a43547964b8e5fc79ab0b61c20bf6b1
title: ProductValidationInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_productvalidationinterface_656713.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productvalidationinterface_656713.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0526a2d48d06e0503d20f1b359acbadf8f93333ae8793f582895297d208e827a
description: The ProductValidationInterface implements compatibility rules, also known as configuration rules or validation rules. Compatibility rules specify the relationships between products. For example, one product could require, recommend, or exclude another product. The ProductValidationInterface validates the compatibility of the products in an opportunity, order, or quote. For more information about compatibility rules, see Compatibility RulesCompatibility Rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ProductValidationInterface

The ProductValidationInterface implements compatibility rules, also known as configuration rules or validation rules. Compatibility rules specify the relationships between products. For example, one product could require, recommend, or exclude another product. The ProductValidationInterface validates the compatibility of the products in an opportunity, order, or quote. For more information about compatibility rules, see Compatibility RulesCompatibility Rules.

**Type**

Strongly typed

**Triggered When**

The ProductValidationInterface is typically triggered when a product is added to, modified in, or deleted from an opportunity, order, or quote.

**Called In**

The ItemListService class calls the ProductValidationInterface. The ItemListService class is responsible for a variety of line item operations, such as renumbering and validation.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d261707e86">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d261707e92">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d261707e86 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d261707e92 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">static void validateLineItems(List itemsList)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultProductValidationImplementationDefaultProductValidationImplementation is nonoperative. It returns the input as output without modification.

**Other Implementations**

- The ProductRelationshipValidationImplProductRelationshipValidationImpl (deprecated) runs product relationships directly, bypassing compatibility rules. The ProductRelationshipValidationImpl supports soft actions only—requires and excludes.
- The ValidationRulesFlowImplementationValidationRulesFlowImplementation runs the active compatibility rules that are defined in the Validation Rules flow. It is an unmanaged implementation.
- The ValidationRulesImplementationValidationRulesImplementation runs all active compatibility rules.

**Input Parameters**

itemsList

Required

Type: List<ItemWrapper>

List of items to validate

**Output Parameters**

None

**Sample Implementation**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The following code does not include a namespace. You must change any referenced package component to refer to the appropriate namespace.

```
global abstract class SampleProductValidationImplementation implements GlobalInterfaces.ProductValidationInterface
{
   global static void validateLineItems(List<ItemWrapper> itemsList)
   {
      string objectName = string.valueOf(itemsList[0].itemSObject.getSObjectType());
      List<Id> ruleIds = new  List<Id>();
      List<SObject> itemList = new  List<SObject>();
      Map<Id, ItemWrapper> masterObjectIdToItemWrapper = new  Map<Id, ItemWrapper>();
      for(Rule__c rule: [SELECT
         Id
      FROM
         Rule__c
      WHERE
         Type__c = 'Configuration' AND ObjectName__c = : objectName AND isActive__c = true])
      {
         ruleIds.add(rule.Id);
      }
      for(ItemWrapper item: itemsList)
      {
         itemList.add(item.itemSObject);
         masterObjectIdToItemWrapper.put(item.itemSObject.Id, item);
      }
      Map<string, object> input = new  Map<string, object>();
      Map<string, object> output = new  Map<string, object>();
      input.put('ruleIdentifierType', 'Id');
      input.put('ruleIdentifiersList', ruleIds);
      FlowStaticMap.flowMap.put('itemList', itemList);
      FlowStaticMap.flowMap.put('masterObjectIdToItemWrapper', masterObjectIdToItemWrapper);
      input.put('isTriggeredByFlow', false);
      input.put('flowMap', FlowStaticMap.flowMap);
      RuleSupport ruleSupport = new  RuleSupport();
      RuleSupport.invokeMethod('executeRules', input, output, null);
   }
}
```
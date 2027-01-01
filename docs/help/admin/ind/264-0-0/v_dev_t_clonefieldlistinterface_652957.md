---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54ff67468194be05b0a45a8681ae9dce979cb71fe192b30ef08db449411c26a0
title: CloneFieldListInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_clonefieldlistinterface_652957.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_clonefieldlistinterface_652957.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d076b1267b9201f2287ca4ff71102de58cedd8563a501741b505c7641c381b77
description: Generate the field list necessary to clone an object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CloneFieldListInterface

Generate the field list necessary to clone an object.

**Type**

Strongly typed

**Triggered When**

The clone operation in SplitProductInterface. DefaultSplitProductImplementation triggers the CloneFieldListInterface. When there is one line item with a quantity greater than one and you want to split it into multiple line items with quantities equal to one, the SplitProductInterface. DefaultSplitProductImplementation is called.

**Called In**

The LineItemManagementController calls the CloneFieldListInterface.

The following is the data flow for the CloneFieldListInterface:

1. LineItemManagementController.splitLine
2. ProductLineItemEventHandler.handleLIAction, with parameter `ProductLineItemActionParam.action = ‘Split’`
3. DefaultSplitProductImplementation
4. CloneObjectUtility.getFieldList
5. CloneFieldListInterface

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30135e120">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30135e125">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d30135e120 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d30135e125 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;String&gt; static List getFieldList(Schema.SObjectType objectType)</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultCloneFieldListImplementationDefaultCloneFieldListImplementation uses getDescribe to get all fields in the object.

**Other Implementations**

None

**Input Parameters**

objectType

Required

Type: <sObjectType>

The type of the item to be split—Opportunity, Order, or Quote Line Item

**Output Parameters**

List<String>

The list of fields that the subsequent clone operation uses

**Sample Implementation**

```
global with sharing class DefaultCloneFieldListImplementation implements GlobalInterfaces.CloneFieldListInterface
{
   global static List<string> getFieldList(Schema.SObjectType objectType)
   {
      List<string> sObjectFields = new List<string>{};
      // Get all the fields from the selected object type using
      // the get describe method on the object type.
      if(objectType != null)
      {
         for(Schema.SObjectField objField: objectType.getDescribe().fields.getMap().values())
         {
            Schema.DescribeFieldResult fieldDesc = objField.getDescribe();
            if(fieldDesc.getType() != DisplayType.LOCATION)
            {
               if(fieldDesc.Name != 'TotalPrice')
               {
                  sObjectFields.add(fieldDesc.Name);
               }
            }
         }
      }
      return sObjectFields;
   }
   global class InvalidImplementationException extends Exception
   {
   }
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d0a9f6e552ea788cb1e83a0c11be870000b19f30c2d531410d5fe00efd70e2
title: GetDocTemplateNameInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getdoctemplatenameinterface_653888.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getdoctemplatenameinterface_653888.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8cf180851ce344e4c31f8bc571932f8f44a77102fbf03b634eaa9baeebec10
description: Get the template name for opportunity, order, or quote PDF file generation. The template must have an active version to use.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetDocTemplateNameInterface

Get the template name for opportunity, order, or quote PDF file generation. The template must have an active version to use.

**Type**

Loosely typed

**Triggered When**

Creating a PDF file for an opportunity, order, or quote, triggers the GetDocTemplateNameInterface.

**Called In**

The PDF component controller calls the GetDocTemplateNameInterface to get the active document template name.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242869e71">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242869e77">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d242869e71 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d242869e77 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetDocTemplateNameImplementationDefaultGetDocTemplateNameImplementation gets the template name from the PDF Template Name custom setting.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, getDocTemplateName

contextId

Provided

Type: Id

The context ID, for example:

```
Id contextId = (Id) inputMap.get('contextObjId');
```

objTypeName

Provided

Type: String

The object name, for example:

```
String objTypeName = (String) inputMap.get('objTypeName');
```

itemsObj

Provided

Type: List <sObject>

**Output Parameters**

templateName

Required

The contract template name, for example:

```
outMap.put('templateName', documentTemplateName);
```

**Sample Implementation**

```
global with sharing class DefaultGetDocTemplateNameImplementation implements VlocityOpenInterface{
   global Boolean invokeMethod(String methodName, Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options) {
   Boolean success = true;
   if(methodName == 'getDocTemplateName')
   {
      getDocTemplateName(inputMap, outMap, options);
   }
   return success;
   }
   private void getDocTemplateName (Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options){
      //get contextId, object name and all items in case the custom impl need them
      Id contextId = (Id) inputMap.get('contextObjId');
      String objTypeName = (String) inputMap.get('objTypeName');
      List<Sobject> items = (List<SObject>) inputMap.get('itemsObj');
      PDFDocumentTemplate__c myCS = PDFDocumentTemplate__c.getInstance(objTypeName);
      if(myCS!=null){
         String documentTemplateName = myCS.DocumentTemplateName__c;
         outMap.put('templateName', documentTemplateName);
      }
   }
}
```
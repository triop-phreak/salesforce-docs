---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1141988111b6d742d076bafccbf4d464cf6f35dacf071af43fd58b00290301eb
title: GetDocumentTemplateListInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getdocumenttemplatelistinterface_653955.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getdocumenttemplatelistinterface_653955.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fa05db5aaad500433554b256b1b6e00c664144acab1c33c41763c669ede5bab
description: Enable a user to choose a template to attach to a contract document in the run time user interface. The template list varies based on the interface implementation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetDocumentTemplateListInterface

Enable a user to choose a template to attach to a contract document in the run time user interface. The template list varies based on the interface implementation.

**Type**

Loosely typed

**Triggered When**

The GetDocumentTemplateListInterface is triggered when the system renders the contract document user interface.

**Called In**

The ContractDocumentService class, getTemplateList method calls the GetDocumentTemplateListInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296662e77">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296662e83">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d296662e77 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d296662e83 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetTemplateListImplementationDefaultGetTemplateListImplementation includes the active document templates that are applicable to the contract for the user to select.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, getDocumentTemplateList

contextObjectName

Provided

The contract name, for example:

```
String contextObjectName = (String) inputMap.get('contextObjName');
```

**Output Parameters**

documentTemplateList

Required

The list of contract templates, for example:

```
outMap.put('documentTemplateList', tempList);
```

**Sample Implementation**

```
global with sharing class CustomtGetTemplateListImplementation implements vlocity_cmt__VlocityOpenInterface {
   public Boolean invokeMethod(String methodName, Map < String, Object > inputMap, Map < String, Object > outMap, Map < String, Object > options) {
      Boolean success = true;
      if (methodName == 'getDocumentTemplateList') {
         getTemplateList(inputMap, outMap, options);
      }
      return success;
   }
   private void getTemplateList(Map < String, Object > inputMap, Map < String, Object > outMap, Map < String, Object > options) {
      String contextObjectName = (String) inputMap.get('contextObjName');
      List < vlocity_cmt__DocumentTemplate_c > templist = new List < vlocity_cmt__DocumentTemplate_c > ();
      String objName = nameSpaceprefix + 'DocumentTemplate__c';
      try {
         List < Schema.SObjectField > fields = ObjectDescriber.getDescribe(objName).getFields().values();
         String orderby = 'Name';
         String whereClause = 'vlocity_cmt__IsActive_c=true AND vlocity_cmt__ApplicableTypes_c INCLUDES ('
         '\'' + contextObjectName '\'' + ')';
         templist = (List < vloicty_cmt__DocumentTemplate__c > ) ApplicationUtilities.queryForFieldsSortBy(objName, fields, orderby, whereClause);
      } catch (Exception e) {
         throw e;
      }
      if (tempList != null && tempList.size() > 0) {
         outMap.put('documentTemplateList', tempList);
      }
   }
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3837436d042facaaef8b9af392480abc56f7292d28cfd68a18ba5df4a6583f65
title: IsContractDocumentEditableInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_iscontractdocumenteditableinterface_654766.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_iscontractdocumenteditableinterface_654766.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba3f7aac1a86e1cc98ebd5777f5b5467eb36747eef06602ae0f787adb5a7d89d
description: Determine whether a contract document can be changed.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# IsContractDocumentEditableInterface

Determine whether a contract document can be changed.

**Type**

Loosely typed

**Triggered When**

The IsContractDocumentEditableInterface is triggered when the system renders the contract document user interface. If the contract is editable, the contract document user interface displays the Template picklist and the **Attach Template**, **Remove Template**, and **Customize** buttons. If a contract is not editable, the contract document user interface is read-only.

**Called In**

The ContractDocumentVersionSection component uses the ContractDocumentDisplayController, which calls the IsContractDocumentEditableInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96608e86">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96608e92">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d96608e86 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d96608e92 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultIsContractDocumentEditableImplDefaultIsContractDocumentEditableImplimplementation determines if a contract document can be changed or not, including the permission to switch the template, customize a document, or remove a template. When a contract status is draft and the contract document status is active, you can switch the template, remove the template, or customize the document.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, isContractDocumentEditable

contractVersionId

Provided

Type: Id

The contract version ID, for example:

```
Id contractVersionId = (Id) inputMap.get('contractVersionId');
```

**Output Parameters**

Boolean

Required

Whether the contract is editable, for example:

```
outMap.put('editable', true); or outMap.put('editable', false);
```

**Sample Implementation**

```
global with sharing class CustomContractDocumentEditableImpl implements vlocity_cmt.VlocityOpenInterface
{
   public Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      if(methodName == 'isContractDocumentEditable')
      {
         getEditable(inputMap, outMap, options);
      }
      return success;
   }
   private void getEditable(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      string nameSpaceprefix = ApplicationUtilities.getNameSpacePrefix();
      Id contractVersionId = (Id)inputMap.get('contractVersionId');
      List<vlocity_cmt__ContractVersion__c> contractVersions = [SELECT
         Id,
         vlocity_cmt__Status__c,
         vlocity_cmt__ContractStatus__c
      FROM
         vlocity_cmt__ContractVersion__c
      WHERE
         Id = : contractVersionId];
      if(contractVersions != null && contractVersions.size() == 1)
      {
         if(contractVersions[0].vlocity_cmt__Status_c == 'Active' && contractVersions[0].vlocity_cmt__ContractStatus_c == 'Draft')
         {
            outMap.put('editable', true);
         }
         else
         {
            outMap.put('editable', false);
         }
      }
   }
}
```
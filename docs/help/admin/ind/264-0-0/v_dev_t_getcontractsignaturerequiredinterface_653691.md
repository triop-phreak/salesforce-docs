---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f234dd223a9a56928ff679bee4b9542f6030d28391cd4c33f1b34492d9c9e3
title: GetContractSignatureRequiredInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getcontractsignaturerequiredinterface_653691.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getcontractsignaturerequiredinterface_653691.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d99aa64319088cc6868d8eb6642620d26e21285592459addf477d1f56b72c03
description: If a quote has contracts associated with it, the GetContractSignatureRequiredInterface determines if an order can be created or if contracts must be signed first.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetContractSignatureRequiredInterface

If a quote has contracts associated with it, the GetContractSignatureRequiredInterface determines if an order can be created or if contracts must be signed first.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Previously, the GetContractSignatureRequiredInterface used a misspelling of the word _signature_—`GetContractSignitureRequiredInterface`.

**Type**

Loosely typed

**Triggered When**

GetContractSignatureRequiredInterface is triggered when the system renders the Quote Manager. The logic in the GetContractSignatureRequiredInterface determines if the **Create Order** button is enabled.

**Called In**

The GetContractSignatureRequiredInterface is called in ProductConfigurationController.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230938e98">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230938e104">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d230938e98 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d230938e104 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultContractSignatureRequiredImplDefaultContractSignatureRequiredImpl implementation requires all contract documents to be signed if the contract template they use requires a signature.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method name to execute, for example, getIsRequireSignature

contextId

Provided

Type: Id

The ID of the object with which the contract is associated, such as Opportunity, Order, or Quote, for example:

```
Id contextId = (Id)inputMap.get('contextObjId');
```

**Output Parameters**

isSignatureRequired

Required

Boolean that indicates if a signature is required, `outMap.put('isSignatureRequired', true/false);`

**Sample Implementation**

```
global with sharing class CustomContractSignatureRequired implements vlocity_cmt.VlocityOpenInterface {
   public Boolean invokeMethod(String methodName, Map < String, Object > inputMap, Map < String, Object > outMap, Map < String, Object > options) {
      Boolean success = true;
      if (methodName == 'getIsRequireSignature') {
         getIsrequireSignature(inputMap, outMap, options);
      }
      return success;
   }
   private static void getIsRequireSignature(Map < String, Object > inputMap, Map < String, Object > outMap, Map < String, Object > options) {
      String nameSpaceprefix = 'vlocity_cmt__';
      Id contextId = (Id) inputMap.get('contextObjId');
      Schema.SObjectType contextObjType = Id.valueOf(contextId).getSObjectType();
      String contextObjName = contextObjType.getDescribe().getName();
      if (contextObjName != 'Quote') {
         outMap.put('isSignatureRequired', false);
      } else {
         String queryStr = 'Select Id,' + nameSpaceprefix + 'ContractId__r.' + contextObjName '+Id__c, '
         nameSpaceprefix '+DocumentTemplateId__r.' + nameSpaceprefix + 'IsSignatureRequired__c,';
         queryStr = nameSpaceprefix + 'HasDocumentSignaturePending_c, ' + nameSpaceprefix + 'CountOfDocuSignDocument__c ';
         queryStr = ' From ' + nameSpaceprefix + 'ContractVersion__c where ' + nameSpaceprefix + 'ContractId__r.' + contextObjName + 'Id__c=:contextId AND ' + nameSpacePrefix + 'Status_c=\'Active\'';
         queryStr += ' Order by LastModifiedDate desc ';
         List < Sobject > contractVersions;
         try {
            contractVersions = database.query(queryStr);
         } catch (Exception e) {
            throw e;
         }
         if (contractVersions != null && contractVersions.size() > 0) {
            boolean atLeastOneRequireSignature = false;
            for (SObject sVersion: contractVersions) {
               ContractVersion_c version = (ContractVersion_c) sVersion;
               boolean signatureFlag = (boolean) version.DocumentTemplateId_r.IsSignatureRequired_c;
               boolean signaturePending = (boolean) version.HasDocumentSignaturePending__c;
               integer countSignatureDoc = (integer) version.CountOfDocuSignDocument__c;
               if (signatureFlag && (signaturePending || countSignatureDoc == 0)) {
                  outMap.put('isSignatureRequired', true);
                  atLeastOneRequireSignature = true;
                  break;
               }
            }
            if (!atLeastOneRequireSignature) {
               outMap.put('isSignatureRequired', false);
            }
         }
      }
   }
}
```
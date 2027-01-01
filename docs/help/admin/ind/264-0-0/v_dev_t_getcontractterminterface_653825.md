---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e981055f06547a8123f8726af32a1be8e02736036d9ed13b8b9df577e625654d
title: GetContractTermInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getcontractterminterface_653825.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getcontractterminterface_653825.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9ff66db2892acfbcc048ef5956d9038855147107c4915b698873c4d60c9b00e
description: When a contract is created and the contract term is not specified, the GetContractTermInterface can dynamically assign the contract term.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetContractTermInterface

When a contract is created and the contract term is not specified, the GetContractTermInterface can dynamically assign the contract term.

**Type**

Loosely typed

**Triggered When**

The GetContractTermInterface is triggered when a contract is created or updated and the contract term is empty.

**Called In**

The methods cmContractTriggerHandler.afterInsert and afterUpdate call the GetContractTermInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177393e68">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177393e74">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d177393e68 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d177393e74 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetContractTermImplementation does not assign the contract term when a contract is created and the contract term is not specified.

**Other Implementations**

The GetContractTermFromMatrixImplementation dynamically assigns the contract term when a contract is created and the contract term is not specified. The GetContractTermFromMatrixImplementation invokes the ContractTerms calculation procedure. You can configure the calculation procedure based on your needs. The procedure can use Omnistudio Data Mapper input and output bundles to extract and upsert updated terms.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The GetContractTermFromMatrixImplementation is not documented because it is a public class.

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, getContractTerms

contractIds

Provided

Type: Id

The contract IDs associated with the object:

```
Set<Id> contractIds =(Set<Id>) inputMap.get('contractIds');
```

**Output Parameters**

contractTermMap

Optional

If the contract term must be updated, the implementation handles the database update:

```
outMap.put('contractTermMap', contractTermMap);
```

**Sample Implementation**

```
global with sharing class CustomGetContractTermImplementation implements vlocity_cmt.VlocityOpenInterface
{
   public Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      if(methodName == 'getContractTerms')
      {
         getContractTerms(inputMap, outMap, options);
      }
      return success;
   }
   private void getContractTerms(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Set<Id> contractIds = (Set<Id>)inputMap.get('contractIds');
      if(contractIds != null)
      {
         Map<string, object> inputs = new  Map<string, object>();
         Map<string, object> output = new  Map<string, object>();
         List<Id> contractIdList = new  List<Id>(contractIds);
         options.put('sourceObjectIds', contractIdList);
         options.put('configurationName', 'ContractTerms');
         options.put('outputKey', 'terms');
         vlocity_cmt.PricingMatrixCalculationService svc = new  vlocity_cmt.PricingMatrixCalculationService();
         svc.invokeMethod('calculate', inputs, output, options);
         object termMap = output.get('terms');
         Map<Id, Map<string, object>> contractTermMap = new  Map<Id, Map<string, object>>();
         outMap.put('contractTermMap', contractTermMap);
      }
   }
}
```
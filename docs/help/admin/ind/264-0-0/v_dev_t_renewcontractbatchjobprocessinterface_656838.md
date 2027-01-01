---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ae0796fc9f5ed42d85b1b244a2885beca01ee01879e33ae1599e154fabb1ac
title: RenewContractBatchJobProcessInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_renewcontractbatchjobprocessinterface_656838.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_renewcontractbatchjobprocessinterface_656838.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1b46fd90ee09cdaef0d0e36f7ee649848aca12ab645c8252e5fafc867a05be8
description: RenewContractBatchJobProcessInterface processes the list of contracts that are ready for renewal.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# RenewContractBatchJobProcessInterface

RenewContractBatchJobProcessInterface processes the list of contracts that are ready for renewal.

**Type**

Loosely typed

**Triggered When**

The batch job RenewContractBatchJob triggers the RenewContractBatchJobProcessInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165896e55">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165896e61">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d165896e55 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d165896e61 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map&lt;String,Object&gt; inputMap, Map&lt;String,Object&gt; outMap, Map&lt;String,Object&gt; options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultContractRenewalProcessDefaultContractRenewalProcess implementation creates opportunity, order, or quote and its line items based on the `AutoRenewObjectCreation__c` value. If no value is specified, the implementation updates the contract `SendRenewalNotification__c` value.

**Other Implementations**

None

**Input Parameters**

contractList

Required

Type: List<Contract>

The list of contracts that can be processed for renewal

**Output Parameters**

None

**Sample Implementation**

```
global with sharing class DefaultContractRenewalProcess implements VlocityOpenInterface
{
   global Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      try
      {
         if(methodName == 'processContractRenewal')
         {
            processContractRenewal(inputMap, outMap, options);
         }
      }
      catch(Exception ex)
      {
         success = false;
         throw ex;
      }
      return success;
   }
   private void processContractRenewal(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      List<Contract> contractList = (List<Contract>)inputMap.get('contractList');
      Logger.dbg('Contract List with array size: ' + contractList);
      List<Contract> opptyContractList = new  List<Contract>();
      List<Contract> quoteContractList = new  List<Contract>();
      List<Contract> orderContractList = new  List<Contract>();
      List<Contract> notificationContractList = new  List<Contract>();
      for(Contract contract: contractList)
      {
         if(contract.AutoRenewObjectCreation__c == 'Opportunity')
         {
            opptyContractList.add(contract);
         }
         else if(contract.AutoRenewObjectCreation__c == 'Quote')
         {
            quoteContractList.add(contract);
         }
         else if(contract.AutoRenewObjectCreation__c == 'Order')
         {
            orderContractList.add(contract);
         }
         else
         {
            notificationContractList.add(contract);
         }
      }
      Logger.dbg('Oppty Contract List: ' + opptyContractList);
      ObjectsClonerService.cloneObjectsAndLineItems('Opportunity', opptyContractList);
      Logger.dbg('Quote Contract List: ' + quoteContractList);
      ObjectsClonerService.cloneObjectsAndLineItems('Quote', quoteContractList);
      Logger.dbg('Order Contract List: ' + orderContractList);
      ObjectsClonerService.cloneObjectsAndLineItems('Order', orderContractList);
      if(notificationContractList.size() > 0)
      {
         Logger.dbg('Notification Contract List: ' + notificationContractList);
         processNotificationContracts(notificationContractList);
      }
   }
   private void processNotificationContracts(List<Contract> notificationContractList)
   {
      Logger.dbg('Inside processNotificationContracts');
      for(Contract contract: notificationContractList)
      {
         contract.SendRenewalNotification__c = true;
      }
      Update notificationContractList;
   }
}
```
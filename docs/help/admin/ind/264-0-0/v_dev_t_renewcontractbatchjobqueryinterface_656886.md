---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ae2cfa42a1d539119cca66f1f52d8f099bef05eedc96f5e35d6ad935d86a2bb
title: RenewContractBatchJobQueryInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_renewcontractbatchjobqueryinterface_656886.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_renewcontractbatchjobqueryinterface_656886.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b870135a3366feb6df9f6ca2f87518df63f13123c3fc205659ab01c0d331203
description: Returns the query that gets a list of contracts that are ready for renewal.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# RenewContractBatchJobQueryInterface

Returns the query that gets a list of contracts that are ready for renewal.

**Type**

Loosely typed

**Triggered When**

The first part of the RenewContractBatchJob triggers the RenewContractBatchJobQueryInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d317835e52">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d317835e58">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d317835e52 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d317835e58 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map&lt;String,Object&gt; inputMap, Map&lt;String,Object&gt; outMap, Map&lt;String,Object&gt; options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultContractRenewalQueryDefaultContractRenewalQuery implementation is `IsAutoRenew__c = false AND RenewalStartDate__c < today`.

**Other Implementations**

None

**Input Parameters**

None

**Output Parameters**

query

Required

The query that the batch job will execute, for example:

```
'Select Id,AutoRenewObjectCreation__c,SendRenewalNotification__c from Contract 
where IsAutoRenew__c = false AND RenewalStartDate__c < '+today+
' AND RenewalStartDate__c > '+lastRunDate
```

**Sample Implementation**

```
global with sharing class DefaultContractRenewalQuery implements VlocityOpenInterface
{
   global Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      try
      {
         if(methodName == 'getQueryString')
         {
            getQueryString(inputMap, outMap, options);
         }
      }
      catch(Exception ex)
      {
         success = false;
         throw ex;
      }
      return success;
   }
   private void getQueryString(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      string lastRunDate = '2000-01-01';
      //Get today's date
      Date todaysDate = Date.today();
      Integer year = todaysDate.year();
      Integer month = todaysDate.month();
      Integer day = todaysDate.day();
      string dayString = string.valueOf(day);
      string monthString = string.valueOf(month);
      if(day < 10)
      {
         dayString = '0' + day;
      }
      if(month < 10)
      {
         monthString = '0' + month;
      }
      string today = year + '-' + monthString + '-' + dayString;
      //Get last batch job run date
      List<CpqConfigurationSetup__c> cpqSetUpList = [SELECT
         Id,
         Name,
         SetupValue__c
      FROM
         CpqConfigurationSetup__c
      WHERE
         Name = 'ContractRenewalBatchJob'];
      if(cpqSetUpList.size() != 0)
      {
         lastRunDate = cpqSetUpList.get(0).SetupValue__c;
      }
      string query = 'Select Id,AutoRenewObjectCreation__c,SendRenewalNotification__c from Contract where IsAutoRenew__c = false AND RenewalStartDate__c < ' + today + ' AND RenewalStartDate__c > ' + lastRunDate;
      outMap.put('query', query);
   }
}
```
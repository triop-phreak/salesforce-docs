---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55acb435b5e4083ddc1375b6687afd4f3a8b5c42fa66bd97d6ffd4e47662175b
title: GetFrameContractQueryWhereClauseInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getframecontractquerywhereclauseinterface_654010.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getframecontractquerywhereclauseinterface_654010.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580f84c5b5bc507a41d98fc403fc156037bcaf3b59ae878de3d66896db360ed7
description: Use a query WHERE clause to find applicable frame contracts to apply to opportunities, orders, and quotes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetFrameContractQueryWhereClauseInterface

Use a query WHERE clause to find applicable frame contracts to apply to opportunities, orders, and quotes.

**Type**

Loosely typed

**Triggered When**

The GetFrameContractQueryWhereClauseInterface is triggered when the user clicks the **Apply Frame Contract** button on the Opportunity, Order, or Quote record detail page.

**Called In**

The FrameContractDisplayController calls the GetFrameContractQueryWhereClauseInterface to get a list of applicable frame contracts.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214072e77">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214072e83">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d214072e77 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d214072e83 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetFrameContractWhereClauseDefaultGetFrameContractWhereClause gets the list of contracts using a WHERE clause:

```
IsFrameContract__c==true AND today is between StartDate and EndDate AND Account is the same as this Opportunity/Quote/Order
```

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, getFrameContractQueryWhereClause

contextId

Provided

Type: Id

The ID of the object to which the frame contract is applied, for example, Opportunity, Order, or Quote:

```
Id contextId = (Id) inputMap.get('contextId');
```

contextObjAccountValue

Provided

Type: Id

The Account ID for the object to which the frame contract is applied, for example:

```
Id accountFieldValue = (Id) inputMap.get('contextObjAccountValue');
```

**Output Parameters**

frameContractQueryWhereClause

Required

The query WHERE clause, for example:

```
outMap.put('frameContractQueryWhereClause', whereClause);
```

**Sample Implementation**

```
global with sharing class CustomGetFrameContractWhereClause implements vlocity_cmt.VlocityOpenInterface {
   public Boolean invokeMethod(String methodName, Map < String, Object > inputMap, Map < String, Object > outMap, Map < String, Object > options) {
      Boolean success = true;
      if (methodName == 'getFrameContractQueryWhereClause') {
         getFrameContractQueryWhereClause(inputMap, outMap, options);
      }
      return success;
   }
   private void getFrameContractQueryWhereClause(Map < String, Object > inputMap, Map < String, Object > outMap, Map < String, Object > options) {
      Id contextId = (Id) inputMap.get('contextId');
      Id accountFieldValue = (Id) inputMap.get('contextObjAccountValue');
      Date currentDate = System.today();
      String namedFrameContractFlag = 'vlocity_cmt__IsFrameContract__c';
      String whereClause = ' where startDate<=:currentDate AND (EndDate >=:currentDate OR EndDate=NULL) AND AccountId='
      '\'' + String.escapeSingleQuotes(accountFieldValue)
      '\''
      ' AND ' + namedFrameContractFlag '=true';
      outMap.put('frameContractQueryWhereClause', whereClause);
   }
}
```
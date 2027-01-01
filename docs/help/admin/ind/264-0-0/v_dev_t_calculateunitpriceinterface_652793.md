---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f9f11eb7ef60d5a96eecb43d85e5fe25d90781344ac6658c9374ff54697fa8a
title: CalculateUnitPriceInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_calculateunitpriceinterface_652793.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_calculateunitpriceinterface_652793.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c83734db62a45f52e207d2eeed32cf41c601aab9627da764a5f83fcedefcc319
description: Populates the Unit Price field in the Opportunity line item object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CalculateUnitPriceInterface

Populates the Unit Price field in the Opportunity line item object.

**Type**

Strongly typed

**Triggered When**

Creating an opportunity with line items triggers the CalculateUnitPriceInterface.

**Called In**

The TelcoOpptyTriggerHandler.afterUpdate method calls the CalculateUnitPriceInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198874e59">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198874e64">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d198874e59 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d198874e64 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;sObject&gt; calcUnitPrice(List&lt;sObject&gt; itemList, Id objId, Decimal numMonths)</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultCalculateUnitPriceImplementationDefaultCalculateUnitPriceImplementation is nonoperative. It returns the input as output without modification.

**Other Implementations**

The CalculateUnitPriceImplementationCalculateUnitPriceImplementation calculates and updates the unit price for a set of line items using the calculation:

```
Unit Price = One Time Calculated Price + (Recurring Calculated Price * Number Of Contracted Months)
```

**Input Parameters**

itemList

Required

Type: List<sObject>

Opportunity line item

objId

Required

Type: Id

Parent object ID, in this case, the opportunity ID

numMonths

Required

Type: Decimal

Number of contracted months in the opportunity, for example, `Oppty.NumberOfContractedMonths`

**Output Parameters**

List<sObject>

Returned list of line items

**Sample Implementation**

```
global with sharing class DefaultCalculateUnitPriceImplementation implements GlobalInterfaces.CalculateUnitPriceInterface
{
   global List<SObject> calcUnitPrice(List<SObject> itemList, Id objId, decimal numMonths)
   {
      return itemList;
   }
}
```
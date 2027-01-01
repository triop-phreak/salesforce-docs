---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be0ecb5208923c787cb0c937ffd9903e8a64123cdd832c7265d7b55490a8ceb6
title: ApprovalStatusInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_approvalstatusinterface_652515.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_approvalstatusinterface_652515.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f67726c589a48077fc43ae24e6ce445f281739a000181c20622e819a807e4233
description: Sets the initial value of the ApprovalStatus field for discount records in the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ApprovalStatusInterface

Sets the initial value of the ApprovalStatus field for discount records in the cart.

**Type**

Loosely typed

**Triggered When**

This interface is triggered when discount records are created or edited in the cart. The Cart Level Discount Approval Required CPQ configuration settingCPQ Configuration Settings Reference must be set to true. This interface does not update records. The APIs that invoke this interface must do the update.

**Called In**

This interface is called by the postCartsDiscounts, configureDiscounts, and deleteCartDiscount Apex methods, which are not documented.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246723e68">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246723e74">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d246723e68 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246723e74 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">sObject Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultApprovalStatusImplementationDefaultApprovalStatusImplementation

**Other Implementations**

None

**Input Parameters**

discounts

Optional

Type: List<SObject>

Specifies the discount records. If no discount records are specified, the discount records are queried from the cart.

**Output Parameters**

error

Type: boolean

Set to true if an error occurs.

errorResult

Type: String

Set to the exception message if an error occurs.

**Sample Implementation**

```
private void updateApprovalStatus(List<SObject> discounts) {
   Map<String, Object> inputMap = new Map<String, Object> { 'discounts' => discounts };
   Map<String, Object> outputMap = new Map<String, Object>();
   Map<String, Object> optionsMap = new Map<String, Object>();
   InvokeService.invokeOpenImplementation('ApprovalStatus', 'generateApprovalStatus', inputMap, outputMap, optionsMap);
   update discounts;
}
```
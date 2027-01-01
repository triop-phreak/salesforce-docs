---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cf3f8ce1f0a14e9457303b08a6db78918d653e16ca0ba8800b3b6d6e50b5a9d
title: ApprovalProcessInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_approvalprocessinterface_652440.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_approvalprocessinterface_652440.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc5d1c0039e501d60053170ff465c2e344edfcfed409b9dd6b27f98d8f24efcb
description: Handles the submission of one or more cart-added discount records for approval.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ApprovalProcessInterface

Handles the submission of one or more cart-added discount records for approval.

**Type**

Loosely typed

**Triggered When**

This interface is triggered when the submitDiscountsForApproval API is called. The custom setting Cart Level Discount Approval Required must be set to true. If it's false, cart-added discount records are always approved.

**Called In**

This interface is called by the submitDiscountsForApproval API.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d287536e62">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d287536e68">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d287536e62 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d287536e68 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">sObject Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultApprovalProcessImplementationDefaultApprovalProcessImplementation

**Other Implementations**

None

**Input Parameters**

objectIds

Optional

Type: Set<Id>

Contains a set of Ids to be submitted for approval. This is taken from the submitDiscountsForApproval API call. If the API call is made with no discount Ids, the discount IDs are queried from the cart.

processName

Optional

Type: String

The name of the process, if applicable. This is taken from the submitDiscountsForApproval API call.

processType

Optional

Type: String

The value `ApprovalProcess` is hard-coded.

**Output Parameters**

result

Type: Map<Id, ApprovalStatus>

The result map contains the result of submission to the approval process. It will be in this format: the key is the <Id> of the discount record; the value is the `ApprovalStatus` value.

errors

Type: boolean

Set to True if an error occurs.

errorResult

Type: String

Set to the exception message if an error occurs.

**Sample Implementation**

```
Map<String, Object> svcInput = new Map<String, Object>();
Map<String, Object> svcOutput = new Map<String, Object>();
Map<String, Object> svcOptions = new Map<String, Object>();
svcInput.put('cartId', cartId);
svcInput.put('objectIds', objectIds);
svcInput.put('processType', 'ApprovalProcess');
svcInput.put('processName', approvalProcessName);
InvokeService.invokeOpenImplementation('ApprovalProcess', 'executeApprovalProcess', svcInput, svcOutput, svcOptions);
```
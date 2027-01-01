---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de9c934ce11268ea1aba9b1151ec488764504d981467dbe69810f8dccf34ea4b
title: TransactionContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_transactioncontextinterface_657482.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_transactioncontextinterface_657482.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf61b1e5544a32277e3c8054612e6fbc6ca24270cd8e4717a69b5e3ee737431b
description: Exposes Digital Commerce API transaction data so users can reuse existing objects in the current transaction.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# TransactionContextInterface

Exposes Digital Commerce API transaction data so users can reuse existing objects in the current transaction.

**Type**

Loosely typed

**Triggered When**

This interface is usually invoked by Digital Commerce APIs to store global configuration objects such as the scope objects of a context.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186931e56">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186931e62">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186931e56 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d186931e62 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('TransactionContextInterface', methodName, input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultTrxnCtxImplementationDefaultTrxnCtxImplementation

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: get

- input: Map<String, Object>
- output: Map<String, Object> ContextValue
- options: Map<String, Object>

For the strings, specify keys that reference the objects accessed in the present transaction. These are usually set in Vlocity internal services.

For the objects, specify the SObjects corresponding to the keys. If the key is null or no key is found, the object is null.
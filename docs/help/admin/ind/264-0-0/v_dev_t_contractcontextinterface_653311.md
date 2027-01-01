---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f681f5f13e762a6b60e0ff391f3bf70e2d65e669feabe3d3efc46783cc204d52
title: ContractContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_contractcontextinterface_653311.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contractcontextinterface_653311.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 406706dc42e5a237b0b6c832cdc4480789d61e2d3277083e0366ec3f202a367f
description: Handles evaluation of a contract context map by merging all the individual context keys.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ContractContextInterface

Handles evaluation of a contract context map by merging all the individual context keys.

**Type**

Loosely typed

**Triggered When**

Invoked by the ContextInputParser while processing the GroupContext. See ContextInputParserInterfaceContextInputParserInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226134e52">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d226134e57">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d226134e52 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d226134e57 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('ContractContextInterface', methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

ContractContextParserContractContextParser

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: parseContextInput

- input: Map<String, Object>
- output: Map<String, Object> ContextValue
- options: Map<String, Object>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f2a91fdabde4b9a7626da4647e93a379efa40f1e212c63e0f5dd2b65a688c32
title: AccountContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_accountcontextinterface_652337.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_accountcontextinterface_652337.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8768dd07ff8ef59a8635af3fbc2b7b489cba95297efa1cd29e4fe331bd065c60
description: Handles evaluation of an account context map by merging all the individual context keys.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AccountContextInterface

Handles evaluation of an account context map by merging all the individual context keys.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378311e52">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378311e57">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d378311e52 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d378311e57 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('AccountContextInterface', methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

AccountContextParserAccountContextParser

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: parseContextInput

- input: Map<String, Object>
- output: Map<String, Object> ContextValue
- options: Map<String, Object>
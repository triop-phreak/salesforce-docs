---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4161426c66ee730f1758fcbe4f320c8cd7fdbea68789d45e91c2a2e97beab99b
title: AssetsContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_assetscontextinterface_652638.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_assetscontextinterface_652638.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77fe3f9402b0577c742eabc372947e8a48f7a7a067c41fd5a5e4a9241baec780
description: Handles evaluation of an asset context map by merging all the individual context keys.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AssetsContextInterface

Handles evaluation of an asset context map by merging all the individual context keys.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d325135e52">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d325135e57">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d325135e52 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d325135e57 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('AssetsContextInterface', methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

AssetsContextParserAssetsContextParser

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: parseContextInput

- input: Map<String, Object>
- output: Map<String, Object> ContextValue
- options: Map<String, Object>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49a21b1301aede41a87f7db30f8b862685afe9f7fd67b8bae9727f7792219427
title: GroupContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_groupcontextinterface_654549.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_groupcontextinterface_654549.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfc6078d8377d7cabbc84b371ec866a3d5365100a01f73a4a6388ba3a15b1534
description: Handles evaluation of a group context map by merging all the individual context keys.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GroupContextInterface

Handles evaluation of a group context map by merging all the individual context keys.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370916e65">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370916e71">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d370916e65 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d370916e71 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('GroupContextInterface', methodName, input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

GroupContextParserGroupContextParser

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: parseContextInput

- input: Map<String, Object>
- output: Map<String, Object> ContextValue
- options: Map<String, Object>
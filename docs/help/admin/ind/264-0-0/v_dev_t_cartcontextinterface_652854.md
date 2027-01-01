---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8132e7bd35e514e4161b46a0cf8083edb3dafcfd81af190ab4140e16f4078d8e
title: CartContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_cartcontextinterface_652854.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cartcontextinterface_652854.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8086b4ec8cbaf64699f4ab32d70595fdff68b2ee2cd27e09790d60dd9ee3c109
description: Takes List<Strings> as input and converts it to an optimized List<Object> for generating a cart context key.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CartContextInterface

Takes List<Strings> as input and converts it to an optimized List<Object> for generating a cart context key.

**Type**

Loosely typed

**Triggered When**

Invoked by Digital Commerce (Cacheable) APIs

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266240e46">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266240e51">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d266240e46 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d266240e51 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">VOIInvoker.invokeMethod('CartContext',methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultCartContextImplementation

**Other Implementations**

None

**Input**

- methodName: parserContextInput
- Map<String, Object>: The list of bundle context key strings to be optimized to generate a cart context key
- contextRawObject type: List<String>
- Example: \[ "bundle\_key1", "bundle\_key2" ... \]

**Output**

Map<String, Object> ContextValue: The optimized List<Object> for generating a cart context key

**Sample Implementation**

```
Map < String, Object > input = new Map<String, Object> {
 'contextRawObject' => ' ["bundlekey1", "bundlekey2"]'
};
vlocity_cmt.VOIInvoker.invokeMethod('CartContext', 'parserContextInput', input, output, options);
Map<String, Object> cartKeyGenObject = (Map <String, Object>) output.get('ContextValue');
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f6ab6205dd7956ed5d00c77876ebe2be1a80cb958243b6f57d887dcaef068e0
title: EligibilityContextInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_eligibilitycontextinterface_653573.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_eligibilitycontextinterface_653573.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47c8cba9f28877def02c99d351d016d76513d84c7a30f7c0b2ad15b64294f70c
description: Returns an optimized Map<String, Object>, which will help the context framework to generate a key.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EligibilityContextInterface

Returns an optimized Map<String, Object>, which will help the context framework to generate a key.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367312e46">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d367312e51">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d367312e46 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d367312e51 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">VOIInvoker.invokeMethod('EligibilityContext', methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultEligibilityContextImplementation

**Other Implementations**

None

**Input**

- methodName: get
- Map<String, Object>: The context eligibility string to be optimized to generate a context key
- Example: `{"accountSla":"gold","accountStatus":"silver"}`

**Output**

Map<String, Object> ContextValue: The optimized representation of context string input for generating a cache eligibility key

**Sample**

```
Map<String, Object> input = new Map<String, Object> {
 'contextRawObject' => '{"accountSla":"gold","accountStatus":"silver"}'
};
vlocity_cmt.VOIInvoker.invokeMethod('EligibilityContext', 'parserContextInput', input, output, options);
Map <String, Object> eligibilityKeyGenObject = (Map<String, Object>) output.get('ContextValue');Map<String, Object> input = new Map<String, Object>{'contextRawObject' => '{"accountSla":"gold","accountStatus":"silver"}'};vlocity_cmt.VOIInvoker.invokeMethod('EligibilityContext','parserContextInput', input, output, options);Map<String, Object> eligibilityKeyGenObject = (Map<String, Object>)output.get('ContextValue');
```
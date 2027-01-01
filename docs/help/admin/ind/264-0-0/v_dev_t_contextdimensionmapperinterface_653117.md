---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e2b4e6068d8ec63753fbf63d667e8bed5f4936df497ce109f124ba0c8230b75
title: ContextDimensionMapperInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_contextdimensionmapperinterface_653117.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextdimensionmapperinterface_653117.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 779edf8545c3b887ebc16521dec72d698c353cabaf5b0e6232855315d056173d
description: Bridges service between Cart-Based and Digital Commerce context rules. Supports multiple scope evaluation for context rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ContextDimensionMapperInterface

Bridges service between Cart-Based and Digital Commerce context rules. Supports multiple scope evaluation for context rules.

**Type**

Loosely typed

**Triggered When**

Invoked by the UrlHashingService while parsing the URL input service. Also invoked by the context service while populating the aggregate context to fetch the details of the dimension code-to-value Map.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63632e46">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63632e51">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d63632e46 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d63632e51 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('ContextDimensionMapperInterface', methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

ContextDimensionMapperContextDimensionMapper

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

This interface has no input or output parameters. It uses a TransactionContext as an input source, which is available through a Vlocity open interface. However, specify the invokeMethod parameters in the signature as follows:

methodName: fetchFieldsByObjName

- input : Map<String, Object>
    
    - param: entityObjName
        
        - Type: String
        - Description: Name of an SObject
- output : Map<String, Object>
    
    - param: CONTEXT\_MAPPING\_SCOPE\_FIELDS
        
        - Type: Set<String>
        - Description: Fields defined in the context mapping related to the SObject
    - param: CONTEXT\_DIM\_FIELD\_MAP
        
        - Type: Map < String, String >
        - Description: Mappings of context dimension codes to SObject fields
    - param: CacheableFields
        
        - Type: Set<String>
        - Description: Fields used for generating the context shape for the input SObject
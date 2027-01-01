---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c4da1b5e323601c17c9ed15415a6c490f0b42f95e621685d66f8802f17ea24a
title: GetPricesBatchJobRecord
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getpricesbatchjobrecord_654313.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getpricesbatchjobrecord_654313.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90fc5fa7febc2d7426fcd080c3954638a35bbb8a0a64fa9fe1de95317ecb3a96
description: Populates the cache with the prices of products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetPricesBatchJobRecord

Populates the cache with the prices of products.

**Type**

Loosely typed

**Triggered When**

Invoked by the (BatchJob)BatchCacheProcessor.start method while running the GetPrices batch job.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d323961e62">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d323961e68">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d323961e62 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d323961e68 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('GetPricesBatchJobRecord', methodName, input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

GetPricesBatchJobRecordGetPricesBatchJobRecord

**Other Implementations**

None. Creating other implementations is not recommended.

**Input and Output**

methodName: getRecords

- input: Map<String, Object>
    
    - params: none
- output: List<VlocityOpenInterface> records

methodName: transformBatchRecordToInput

- input: Map<String, Object>
    
    - params: none
- output: None

methodName: transformScopeAllInput

- input: Map<String, Object>
    
    - List<VlocityOpenInterface> records
- output: Map<String, Object>
    
    - List<CatalogProductRelationship\_\_c> records
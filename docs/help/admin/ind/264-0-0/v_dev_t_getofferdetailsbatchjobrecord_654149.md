---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d109c29f8439550cc08dde24d5f479077d340f82f90e75407b201f873c8cbe54
title: GetOfferDetailsBatchJobRecord
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getofferdetailsbatchjobrecord_654149.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getofferdetailsbatchjobrecord_654149.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f0a2428199412533f4e4a21f5723f1aa234c7c896c545cabba140930a7f2806
description: Populates the cache with the details of individual offers (both products and promotions).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetOfferDetailsBatchJobRecord

Populates the cache with the details of individual offers (both products and promotions).

**Type**

Loosely typed

**Triggered When**

Invoked by the (BatchJob)BatchCacheProcessor.start method while running the GetOfferDetails Batch Job.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273302e62">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273302e68">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d273302e62 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d273302e68 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('GetOfferDetailsBatchJobRecord', methodName, input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

GetOfferDetailsBatchJobRecordGetOfferDetailsBatchJobRecord

Other

**Implementations**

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
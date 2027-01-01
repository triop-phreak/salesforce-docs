---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b3985ea09b3564aa323a3163634c79ea005260f386bbc9627a2db42115be569
title: GetRelatedOffersBatchJobRecord
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getrelatedoffersbatchjobrecord_654433.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getrelatedoffersbatchjobrecord_654433.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 679253af09920a7ea0c9d8b4f06f02762c70322c2ee48920bcc5bf02e3817e70
description: Populates the cache with the parent offers for individual offers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetRelatedOffersBatchJobRecord

Populates the cache with the parent offers for individual offers.

**Type**

Loosely typed

**Triggered When**

Invoked by the (BatchJob)BatchCacheProcessor.start method while running the GetContainOffers batch job.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d347396e62">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d347396e68">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d347396e62 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d347396e68 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('GetRelatedOffersBatchJobRecord', methodName, input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

GetRelatedOffersBatchJobRecordGetRelatedOffersBatchJobRecord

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ec10ea9b0f6b59d50d6973296c844f8db9f856be9928572a29c4ac3e676af29
title: GetOffersHierarchyBatchJobRecord
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getoffershierarchybatchjobrecord_654258.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getoffershierarchybatchjobrecord_654258.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86f3eff2ca4f62f3ac5ec3bb4a15537df8019eca8c15760b5753dfae91e9c16a
description: Populates the cache with the hierarchy of bundles. This data is used in the GetOfferDetails Job.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetOffersHierarchyBatchJobRecord

Populates the cache with the hierarchy of bundles. This data is used in the GetOfferDetails Job.

**Type**

Loosely typed

**Triggered When**

Invoked by the (BatchJob)BatchCacheProcessor.start method while running the GetOffersHierarchyHelper batch job.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188510e65">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188510e71">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d188510e65 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d188510e71 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('GetOffersHierarchyBatchJobRecord', methodName, input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

GetOffersHierarchyBatchJobRecordGetOffersHierarchyBatchJobRecord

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
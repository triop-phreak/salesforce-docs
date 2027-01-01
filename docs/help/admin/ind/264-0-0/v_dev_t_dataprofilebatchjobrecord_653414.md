---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33bf3ae5f959a9b4b27f2e6ca930238a956d8a9b367f98f7462b806250b1fc79
title: DataProfileBatchJobRecord
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_dataprofilebatchjobrecord_653414.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_dataprofilebatchjobrecord_653414.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84d073d3782146f14cfa17be949f26630608a93770239b0fb9b64b2eaff9533e
description: Generates Products, Promotions, and PCIMap data for existing products related to each catalog.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DataProfileBatchJobRecord

Generates Products, Promotions, and PCIMap data for existing products related to each catalog.

**Type**

Loosely typed

**Triggered When**

Invoked by the (BatchJob)BatchCacheProcessor.start method while running the EcomDataProfileGenerator batch job.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d316736e46">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d316736e51">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d316736e46 ">
            <p style="margin-bottom:0;">public</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d316736e51 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('DataProfileBatchJobRecord', methodName, input, output, options);</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

DataProfileBatchJobRecordDataProfileBatchJobRecord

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
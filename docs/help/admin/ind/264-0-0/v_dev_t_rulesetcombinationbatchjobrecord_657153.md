---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3bffea677b94a3b09b3492c317c1031067a7178334e8bfe2a6fe367d87f501
title: RuleSetCombinationBatchJobRecord
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_rulesetcombinationbatchjobrecord_657153.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_rulesetcombinationbatchjobrecord_657153.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02f3d35ffe13294e5ed7e8dc81680fc513c77f844917af273cdf132953f4fc72
description: This Interface generates RuleSet context combinations. The batch size is one or more and depends on the average number of rules in each rule set.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# RuleSetCombinationBatchJobRecord

This Interface generates RuleSet context combinations. The batch size is one or more and depends on the average number of rules in each rule set.

**Type**

Loosely typed

**Triggered When**

Invoked by the (BatchJob)BatchCacheProcessor.start method while running the RuleSetCombinationGenerator batch job.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56346e65">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56346e71">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d56346e65 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d56346e71 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('RuleSetCombinationBatchJobRecord', methodName, input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

RuleSetCombinationBatchJobRecord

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
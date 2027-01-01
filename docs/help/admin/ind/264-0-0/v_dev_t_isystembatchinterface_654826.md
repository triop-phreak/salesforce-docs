---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97b5ec18702e47726d7d3b8d91ef3555f532fcb560e4a3984b997f5201a83bbe
title: ISystemBatchInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_isystembatchinterface_654826.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_isystembatchinterface_654826.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20dedcee68f1ab69ed6ba3272c1f891fca2b0ee3ccd89181cb2b06f85194d82
description: ISystemBatchInterface is another version of an interface for Apex implementations between Order Management and external systems. It uses a batch mechanism instead of individual requests like ISystemInterface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ISystemBatchInterface

ISystemBatchInterface is another version of an interface for Apex implementations between Order Management and external systems. It uses a batch mechanism instead of individual requests like ISystemInterface.

**Type**

Strongly typed

**Triggered When**

Executing a Callout orchestration item triggers the ISystemBatchInterface. This is a marker interface. It indicates that the corresponding system interface supports batch mode.

**Called In**

The Vlocity XOM Orchestrator ISystemBatchInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d365989e79">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d365989e85">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365989e79 ">
              <p style="margin-bottom:0;">global</p>
            </td>

            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d365989e85 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">void executeBatch(String url, String path, List&lt;OrchestrationItem__c&gt; batch)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

**Default Implementation**

None

**Other Implementations**

None

**Input Parameters**

url

Required

Type: String

Interface URL

path

Required

Type: String

Interface path

batch

Required

Type: List<String>

Batch of orchestration items to execute

**Output Parameters**

None

**Sample Implementation**

No implementation of ISystemBatchInterface is provided out of the box.

**Related Implementations**

None
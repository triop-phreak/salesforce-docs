---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd5fffe62848f7b890f3d81f497992fbde4f519c3630d2d49bec70ccabcef1ea
title: IAutoTask
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_iautotask_654596.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_iautotask_654596.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d8e8ff57ccf025514f89a2c528fda4b3064fc1dd7392ea7e6dfd4952673caf0
description: The IAutoTask interface is an interface for the Apex implementation of an Order Management auto task, an Order Management calculation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# IAutoTask

The IAutoTask interface is an interface for the Apex implementation of an Order Management auto task, an Order Management calculation.

**Type**

Strongly typed

**Triggered When**

The IAutoTask interface is triggered when the corresponding AutoTask is executed.

**Called In**

The Vlocity XOM Orchestrator calls the IAutoTask interface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83450e76">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83450e82">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d83450e76 ">
              <p style="margin-bottom:0;">global</p>
            </td>

            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d83450e82 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">void executeBatch(List items)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

**Default Implementation**

The XOMAutoTaskAssetizerXOMAutoTaskAssetizer creates assets from the corresponding order at the end of processing.

**Other Implementations**

None

**Input Parameters**

List<OrchestrationItem\_\_c> items

Required

Type: List<String>

The list of orchestration items to execute

**Output Parameters**

None
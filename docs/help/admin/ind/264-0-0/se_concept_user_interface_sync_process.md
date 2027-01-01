---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdf1abfe535d768e2a844b8b9bec7d381a78d9ece7b676420429bcc5f8d23916
title: Monitor Sync Progress
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_user_interface_sync_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_user_interface_sync_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42b726a10414298712ed6a08f3ef6fb5dfe027758e27571bca28b0a79123f1b7
description: View sync progress and connectivity status on the Sync page of the Consumer Goods mobile app.
products:
  - Consumer Goods
release: "264"
---
# Monitor Sync Progress

View sync progress and connectivity status on the Sync page of the Consumer Goods mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

In the Sync page of the Consumer Goods mobile app, view the step-by-step sync progress during different sync types performed on the mobile devices. No activity can be performed on the mobile until the sync completes.

If a sync step has substeps, dots near the progress ring icon show the sync progress. As the substeps progress, the dots change from gray to green. If a substep has errors, the dot and the progress ring become red.

The connectivity icon on the sync page shows these statuses:

- ![Mobile connected to server](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_mobile_connected.png): Mobile device is connected to a network and can access the server.
- ![Mobile not connected to server](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_mobile_notconnected.png): Mobile device is offline.
- ![Backend not accessible from mobile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_backend_notaccessible.png): Mobile device is connected to a network but either has a session timeout or can’t access the server due to weak network connectivity.

The deployment package icon shows the business logic version on the device.

- **[Identify Sync Errors by Using Components in Sync Card](https://help.salesforce.com/s/articleView?id=ind.se_concept_understand_user_interface_sync_process.htm&release=264.0.0&type=5)**  
    Use the Sync card components such as the sync indicator to identify sync errors.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c368c2c15d2181043ae2608f8625f9a33632f9044ffa763b489fd457a0c4a3b
title: Create a Child Assignment from a Parent Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_child_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_child_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8860a066bc2f278b966e5bb6d5d74f3942ee651d0f9c9b54533611897452bcc8
description: You can create child configurations from a parent configuration or from other child configurations.
products:
  - Consumer Goods
release: "264"
---
# Create a Child Assignment from a Parent Configuration

You can create child configurations from a parent configuration or from other child configurations.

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

1. From the App Launcher, find and select **Sync Management**.
2. Click the **Sync Configurator** tab.
3. Click **+Configuration**.
4. Enter a name for the child configuration, and then click **Create**.
    
    The new configuration appears under the parent configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/images/icon_note.png)

Note You can create only three levels for a configuration. You can delete only the lowest level of a configuration because a parent configuration that has active child configurations can’t be deleted.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7de37d6594711190a2a2da6dfd6161ec82f973eacb6329e3b505288b4b20f0a7
title: Queue Sync Users at Maximum Limit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_sync_setting_queue_sync_users_max_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_queue_sync_users_max_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9f33e4f9924da46dca4d829d45bfb3465b20361e33aa072ab1790791c893ec6
description: Prevent overloading the system and maintain optimal performance when the number of sales reps initiating sync simultaneously from their mobile devices exceeds the configured limit.
products:
  - Consumer Goods
release: "264"
---
# Queue Sync Users at Maximum Limit

Prevent overloading the system and maintain optimal performance when the number of sales reps initiating sync simultaneously from their mobile devices exceeds the configured limit.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10027e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10027e68 ">To configure sync settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10027e68 ">CGCloud Mobile Sync Admin</td>

          </tr>
        </tbody>
      </table>

The Queue sync users at maximum limit setting helps you to efficiently manage sync request load when a large number of users initiate sync from their devices. The setting is enabled by default. The sync engine queues sync requests when the number of concurrent sync users exceeds the configured threshold limit. You can configure the maximum number of concurrent users limit on the Sync Config page under the Sync Configuration tab.

The users whose sync requests are queues receive a notification on their device about the queued request and their queue position. This feature is supported with first-sync-of-the-day (FSOD) and initial sync operations only.

1. From the App Launcher, find and select **Sync Configuration**.
2. In Sync Configuration, click **Sync Settings**.
3. In the General Settings section of the Sync Settings page, select the **Queue sync users at maximum limit** checkbox.
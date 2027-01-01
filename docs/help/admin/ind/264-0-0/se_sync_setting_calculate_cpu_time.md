---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a730034b37d93624de28be555960dee9115b9fc1d1456a2b39dc76ba8d34397
title: Calculate Sync Time with CPU Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_sync_setting_calculate_cpu_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_sync_setting_calculate_cpu_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca031a680ac6a4f28addf9b41307a8fbe5ddb293987f0745c2f757c10204ed44
description: Protect your system from reaching potential Apex CPU governance limit exceptions by incorporating a buffer in the calculation of sync execution time.
products:
  - Consumer Goods
release: "264"
---
# Calculate Sync Time with CPU Time

Protect your system from reaching potential Apex CPU governance limit exceptions by incorporating a buffer in the calculation of sync execution time.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3818e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3818e68 ">To configure sync settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3818e68 ">CGCloud Mobile Sync Admin</td>

          </tr>
        </tbody>
      </table>

When you configure this setting, the system includes the CPU calculation time during the calculation of the start time of sync transactions. This setting is disabled by default.

You can configure the time to deduct from the org's governance limit for CPU utilization in Custom Settings in Setup. The default value is 6500 milliseconds.

1. From the App Launcher, find and select **Sync Configuration**.
2. In Sync Configuration, click **Sync Settings**.
3. In the General Settings section of the Sync Settings page, select the **Calculate sync time with CPU time** checkbox.
4. Save your changes.
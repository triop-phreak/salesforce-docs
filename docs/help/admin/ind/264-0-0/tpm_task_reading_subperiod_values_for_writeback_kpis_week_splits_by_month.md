---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9f4ddb8b5973ce73e78c90a5a4944140797a86675f82d21814bdfb3c1c78957
title: Enable Reading Subperiod-Level KPI Values for Monthly Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_reading_subperiod_values_for_writeback_kpis_week_splits_by_month.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_reading_subperiod_values_for_writeback_kpis_week_splits_by_month.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 564dd812e4e1e9e1f2704fa917325c92ddab0ade77a30fdf0ecf1d09b2a63ac7
description: Configure settings to ensure that manually entered KPI values are distributed accurately and dependent KPIs are calcuated correctly within the correct monthly or quarterly boundaries.
products:
  - Consumer Goods
release: "264"
---
# Enable Reading Subperiod-Level KPI Values for Monthly Distribution

Configure settings to ensure that manually entered KPI values are distributed accurately and dependent KPIs are calcuated correctly within the correct monthly or quarterly boundaries.

### Required Editions

Before enabling this feature, make sure that you have configured the system for the storage of subperiod values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

When you provide manual inputs for KPIs at a monthly or quarterly level, some KPI values aren't distributed correctly and spill over into adjacent months. To ensure values are distributed accurately within the correct month's boundaries, you can enable a feature in your org so that the calculation engine reads the pre-calculated subperiod values. This feature is particularly for customers who edit KPIs at the monthly or quarterly level.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to System Settings.
3. Click **New**.
4. Provide these details. This is an org-level system setting.
    - In Name, enter EnableReadSubperiodWriteback\_<salesorg name\>. For example, the system setting name for sales org 0001 - EnableReadSubperiodWriteback\_0001
    - In Value, enter true.
5. Click **Save**.
6. From the App Launcher, select **SF Data Sync**.
7. Select the **System Settings** object and click **Sync**.

After the sync is complete, the Promotion P&L, the Account Plan P&L, Customer Business Plan, and calculation jobs read the generated split-week data. This data ensures that dependent KPIs caculate correctly and that monthly or quarterly manual inputs are distributed accurately.
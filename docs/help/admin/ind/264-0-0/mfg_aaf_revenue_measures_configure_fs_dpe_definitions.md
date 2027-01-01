---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82cc93c47796cc7b2848aab9edf1cc48d6075710082d5506e41122fa47435593
title: Configure the Forecast Set with DPE Definitions for Revenue Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_revenue_measures_configure_fs_dpe_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_configure_fs_dpe_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f8c99ffcf847ea2be92ec690cdb6d846ad2cb3cbf2e4ab421ff5f55b7397263
description: Configure the provided forecast set to use the Data Processing Engine (DPE) definitions for Advanced Account Forecast Revenue Measures.
products:
  - Manufacturing
release: "264"
---
# Configure the Forecast Set with DPE Definitions for Revenue Measures

Configure the provided forecast set to use the Data Processing Engine (DPE) definitions for Advanced Account Forecast Revenue Measures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30529e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30529e66 ">To configure a forecast set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30529e66 ">Manufacturing Advanced Account Forecasting</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Manufacturing in the Quick Find box, and then select **Advanced Account Forecasting**.
2. Click **Edit** next to Sample Forecast Set with Revenue Measures.
3. Expand the Building Blocks section.
4. Click **Edit** next to Data Processing Engine Definitions.
5. Select the Data Processing Engine definitions for Advanced Account Forecast Revenue Measures in the Generation Definition, Regeneration Definition, Recalculation Definition, and Rollover Definition fields, and click **Save**.
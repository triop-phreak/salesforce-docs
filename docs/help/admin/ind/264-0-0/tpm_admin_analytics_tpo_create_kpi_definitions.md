---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f47de3e8645fa618fbab9d8551adb9cb3b137a21b67dc45ebe09fa46f760c5
title: Create a KPI Definition for a KPI Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_create_kpi_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_kpi_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 918a5eb5d4edbd8da36fb6e3068890c6d39331797a4b68298858bb9be4e8c715
description: Create a KPI definition for a KPI set to predict uplift in a promotion.
products:
  - Consumer Goods
release: "264"
---
# Create a KPI Definition for a KPI Set

Create a KPI definition for a KPI set to predict uplift in a promotion.

### Required Editions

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11213e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11213e66 ">To create a KPI definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11213e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and open **KPI Definitions**.
2. Click **New**.
3. For Record Type, select **Uplift Prediction**.
    
    For a particular KPI set, create only one KPI definition with the Uplift Prediction record type.
4. Enter a name and description for the KPI definition.
5. Select the appropriate settings for rounding. storage options, display, read type KPI, and reporting.
6. Add the KPI definition to a KPI set and specify a subset. You can select the KPI subset as **VPC** to show the KPI in the Volume Planning Card or as **Planning** to show the KPI in the P&L view.
7. Save your changes.
8. Sync your changes with the processing service.
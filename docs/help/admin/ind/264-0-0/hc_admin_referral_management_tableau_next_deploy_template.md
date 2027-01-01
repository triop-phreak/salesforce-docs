---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c7fdb706aae9a1bb778f556de3c6241de4fef250b2ff90e79b9ac4c165d164
title: Deploy the Referral Analytics App Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_tableau_next_deploy_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_deploy_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4421bdbd232fe479fccab526531d9885d4f6b9a768c0a739b45c201540409e5c
description: To install the Tableau Next dashboard along with its supporting semantic and visualization layers, deploy the Clinical Referral Analytics app framework template.
products:
  - Health
release: "264"
---
# Deploy the Referral Analytics App Template

To install the Tableau Next dashboard along with its supporting semantic and visualization layers, deploy the Clinical Referral Analytics app framework template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d72679e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72679e66 ">To deploy an app framework template and create an app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72679e66 ">Manage App Framework Apps and Manage App Framework Templates </td>

          </tr>
        </tbody>
      </table>

The template bundles a workspace, a semantic model with metrics and dimensions, visualization widgets, KPI tiles, and the main dashboard.

1. From Setup, open **App Framework Templates**.
2. Select the **Referral Analytics** template, and then select **Create App** to start deployment.
3. Open **App Monitor** to track deployment progress.
4. Confirm that every deployment step returns a success flag.
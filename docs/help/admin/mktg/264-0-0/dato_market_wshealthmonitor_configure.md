---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 979511d007a43f41f3daa8efffcb3513a2dbde567d4513d4c04c316896823ada
title: Configure the Workspace Health Monitoring App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_wshealthmonitor_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_wshealthmonitor_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c82dc2c168dc2019d8c303fb61d750c5ab61ac037fcff10853b6a10b0ed6e7fa
description: You can customize the information that you display for each entity in the Workspace Health Monitoring app. For example, you can change the tolerance to set the urgency level and register to a daily email service.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure the Workspace Health Monitoring App

You can customize the information that you display for each entity in the Workspace Health Monitoring app. For example, you can change the tolerance to set the urgency level and register to a daily email service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55615e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55615e38 ">To configure the Workspace Health Monitoring app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55615e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
2. Click **Installed Solutions**, and then select the **Workspace Health Monitoring app**.
3. Click the Settings icon on each entity card.
4. Set the tolerance.
    
    **Sensitive**: The card appears in red on the main overview and the top filter even if only one failure occurs.
    
    ![Tolerance set to sensitive](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_wshealth_sensitive.png)
    
    **Proportional**: The card appears in red if most items failed. If not, it appears in yellow or green.
    
    ![Tolerance example, proportional](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_wshealth_proportional.png)
5. To subscribe users to a daily email status, select **Subscribe to daily status emails**, and then enter the email addresses.
6. Save your work.

Watch this video for more information about configuring the Workspace Health Monitoring app:
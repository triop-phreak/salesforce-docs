---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ccfa515a468c59a60e5a87242dbc2a9bda10ef58e59f43c4acf81caf3e09fed
title: Set up Tableau Next Analytics Dashboards for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tabnext_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tabnext_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f1f9df27285c1728aa82767477068f23e25cecf46e6e0173e0df0ee39747b78
description: Install Tableau Next analytics dashboards to empower retail bankers with a comprehensive, data-driven view, facilitating the delivery of a personalized and seamless retail banking experience. These powerful, pre-built dashboards show actionable insights across key performance areas, including customer 360 profiles, deposit trends, lead generation, referral sources, and branch activity optimization. By unifying this data, bankers can drive personalized engagement strategies, elevate service efficiency, and deepen client relationships.
products:
  - Financial Services
release: "264"
---
# Set up Tableau Next Analytics Dashboards for Financial Services

Install Tableau Next analytics dashboards to empower retail bankers with a comprehensive, data-driven view, facilitating the delivery of a personalized and seamless retail banking experience. These powerful, pre-built dashboards show actionable insights across key performance areas, including customer 360 profiles, deposit trends, lead generation, referral sources, and branch activity optimization. By unifying this data, bankers can drive personalized engagement strategies, elevate service efficiency, and deepen client relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited </strong>Editions with the Agentforce for Financial Services Add-on License.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121666e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121666e68 ">To use Tableau Next Analytics Dashboards for Financial Services:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121666e68 ">
              <p style="margin-bottom:0;">Tableau Next Limited Consumer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121666e68 ">To manage Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121666e68 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

1. From Setup, [enable Tableau Next](https://help.salesforce.com/s/articleView?language=en_US&id=analytics.tua_admin_enable_tableau.htm&type=5).
2. [Set Up Data 360 for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_data_cloud_set_up_data_cloud.htm&language=en_US).
3. Install the Data 360 Data Kit:
    1. If you use Financial Account Management with standard Salesforce objects, install [Data 360 for Financial Services Cloud Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_fsc_core_objects.htm&language=en_US).
    2. If you use the Financial Services Managed package, install [Data 360 for Financial Services Cloud (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_fsc_managed_package.htm&language=en_US).
4. Install the analytics dashboards.
    1. In Setup, find and select **Salesforce Go**.
    2. Find and select **Tableau Next Analytics for Retail Banking**.
        
        Install the Retail Banking Analytics Dashboards.
    3. Find and select **Tableau Next Analytics for Wealth Management**.
        
        Install the Wealth Management Analytics Dashboards.
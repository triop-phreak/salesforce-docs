---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dbc2a710d0c2b04afacad211721e04e7df3d97c8cba06b41b23a2fc92cd33da
title: Add the Billing Forecast to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_forecast_data_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_forecast_data_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 463bfa718b1dc0fc7cb76a3118625400030aa550f4b3ecda2ca07633ad732faf
description: Complete this setup if you want to review forecast data in the Billing Forecast Console, which uses Tableau Next.
products:
  - Revenue Cloud
release: "264"
---
# Add the Billing Forecast to Data 360

Complete this setup if you want to review forecast data in the Billing Forecast Console, which uses Tableau Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247064e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247064e73 ">To update a Data 360 data bundle:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247064e73 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Before you start, turn on Billing Forecast. Data 360 must be enabled and connected. See [Build your Data Cloud Connection](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_build_data_cloud_connection.htm&release=264.0.0&type=5 "Configure your Data 360 connection for Revenue Cloud .").

If you already use Billing Analytics, add the Billing Forecast object to the Advanced Billing Bundle in Data 360, then update the bundle and redeploy Billing Analytics.

If you haven’t installed Billing Analytics yet, deploy the Common Billing Bundle and the Advanced Billing Bundle, then install Billing Analytics. See [Deploy the Revenue Cloud Intelligence Data Kit](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_deploy_the_revenue_management_intelligence_data_kit.htm&release=264.0.0&type=5 "To view components such as data streams, calculated insights, and data graphs from Data 360, deploy the Revenue Management Intelligence data kits from Data 360 in your Salesforce org.") and [Install Revenue Cloud Intelligence Apps](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_install_rev_intelligence_apps.htm&release=264.0.0&type=5 "After your Revenue Management Intelligence data is ingested into Data 360, you’re ready to install the apps to help you get insights on all your product-to-cash data generated in Revenue Cloud.").

1. From the App Launcher, find and select **Data 360**.
2. Click the **Data Streams** tab.
3. Open the Salesforce CRM data stream for the Advanced Billing Bundle.
4. On the objects page, select **Billing Forecast**.
5. Click **Update**.

After the update completes, from the App Launcher or the Billing app navigation bar, find and select **Billing Forecast Console**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d394ea5b9887ade06cd01761b74bfb43ec6b7c683440a4b1ac0e2e37dc832cc6
title: Install Revenue Management Intelligence Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_install_rev_intelligence_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_install_rev_intelligence_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9ef74acdc1a019163cb429bb56b3b81c1a6432b2e1ef48a23ec9842189f47f7
description: After your Revenue Management Intelligence data is ingested into Data 360, you’re ready to install the apps to help you get insights on all your product-to-cash data generated in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Install Revenue Management Intelligence Apps

After your Revenue Management Intelligence data is ingested into Data 360, you’re ready to install the apps to help you get insights on all your product-to-cash data generated in Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions
              with Revenue Cloud.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To use the Billing Analytics feature, you must have the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">the Revenue Cloud Advanced license and the Revenue
                  Cloud Billing license</a> of Revenue Cloud. Contact your Salesforce account
                executive for more information.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d137587e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137587e88 ">To install Revenue Management Intelligence apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137587e88 ">
              <p>Data Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any admin or design time user permission set in <span>Revenue Cloud</span></p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you install Revenue Management Intelligence, refresh all data streams. On each data stream's page, select **Refresh Now** and wait until the status of each data stream changes to Success for Last Run. After the initial run of the data streams, the Salesforce CRM connector conducts full and incremental refreshes on a set schedule, and you don't need to refresh them manually again.

1. From Setup, in the Quick Find box, enter Revenue Management Intelligence, and then select **Revenue Management Intelligence Setup**.
2. To install Pricing Analytics, in the Pricing Analytics section, select **Install**.
    
    When you install the Pricing Analytics app, a new Pricing Pulse app is added to your org. The Pricing Pulse app is preloaded with the pricing dashboards to help you with your pricing decisions. To view the installed app, you need the Pulse Runtime User permission set.
3. To install DRO Analytics, in the Dynamic Revenue Orchestrator Analytics section, select **Install**.
4. To install Billing Analytics, in the Billing Analytics section, select **Install**.

The installation process can take up to 10 minutes. If the Revenue Management Intelligence app fails to install, use the App Hub tool in Setup to delete the app. Open App Hub and delete the required app. Wait a few minutes, then check the status under App Install History in Setup to confirm the app is completely deleted before restarting the [Revenue Management Intelligence setup](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_set_up_revenue_management_intelligence.htm&language=en_US&type=5).
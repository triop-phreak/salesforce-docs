---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5c0cb08eb66ecee365618d40b893e7de0fecb2dff679ad044a906eee0da6cd1
title: Build your Data 360 Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_build_data_cloud_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_build_data_cloud_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eae4ebb324f86b0fbfcc2911895450d3ae557ab21de9054a4504b9167dbc800
description: Configure your Data 360 connection for Revenue Cloud .
products:
  - Revenue Cloud
release: "264"
---
# Build your Data 360 Connection

Configure your Data 360 connection for Revenue Cloud .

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49970e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49970e91 ">To access Data Cloud Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49970e91 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

1. To check if Data 360 is enabled on your Salesforce org, from Setup, in the Quick Find box enter Data Cloud Setup, and select **Data Cloud Setup Home**.
    
    If Data 360 is enabled, you’ll see details regarding your Data 360 instance on your home org along with your Salesforce org details. If it isn’t enabled, in the Set Up Data Cloud section click **Get Started** to set up Data Cloud.
2. To enable data exchange between your Salesforce org and Data 360, connect Data 360 to your Salesforce org.
    1. From Setup, in the Quick Find box, enter Salesforce CRM and select **Salesforce CRM**.
    2. Click **New**.
    3. Click **Connect to a Salesforce org**.
    4. After your org is connected, verify that the connection is visible and active.
3. To organize and manage your Data 360 data, use a data space. You can use the default data space in your Salesforce org. To create a new data space:
    1. In Setup, find and select **Data Spaces**.
    2. Click **New** to create data spaces.
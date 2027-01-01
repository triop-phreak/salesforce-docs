---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba11b6e17e6c26726db080aee0402df55c2a86550077cc91adada40def6f33e3
title: Set Up Revenue Management Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_set_up_revenue_management_intelligence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_set_up_revenue_management_intelligence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2552849a7b064c6b7ab421ee22c20d4f73910292e5b876e521de7495e294f38b
description: To access dashboards and analytics for all functional areas in Revenue Cloud workstreams, set up Revenue Management Intelligence.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Revenue Management Intelligence

To access dashboards and analytics for all functional areas in Revenue Cloud workstreams, set up Revenue Management Intelligence.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25652e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25652e85 ">To view the setup page for Revenue Management Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25652e85 ">
              <p>User is System Admin </p>
              <p style="margin-bottom:0;">Any admin or design time user permission set in <span>Revenue Cloud</span></p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Analytics Apps and Template functionality included as a part of Tableau Einstein is available in English only.

To set up Revenue Management Intelligence, create and map Data 360 assets and ingest Data 360 data. Use the Revenue Management Intelligence guided setup to configure Data 360 and the analytics features for each Revenue Cloud workstream

1. From Setup, in the Quick Find box, enter Intelligence, and then select **Intelligence Setup**.
2. [Build your Data 360 connection](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_build_data_cloud_connection.htm&language=en_US).
3. [Configure access to Revenue Management Intelligence](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_data_cloud_permission_sets.htm&language=en_US).
4. [Deploy the Revenue Management Intelligence data kit](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_deploy_the_revenue_management_intelligence_data_kit.htm&language=en_US).
5. [Install Revenue Management Intelligence apps](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_install_rev_intelligence_apps.htm&language=en_US&type=5).

- **[Build your Data 360 Connection](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_build_data_cloud_connection.htm&release=264.0.0&type=5)**  
    Configure your Data 360 connection for Revenue Cloud .
- **[Configure Access to Revenue Management Intelligence](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_data_cloud_permission_sets.htm&release=264.0.0&type=5)**  
    Assign permissions to view and manage Revenue Management Intelligence.
- **[Deploy the Revenue Management Intelligence Data Kit](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_deploy_the_revenue_management_intelligence_data_kit.htm&release=264.0.0&type=5)**  
    To view components such as data streams, calculated insights, and data graphs from Data 360, deploy the Revenue Management Intelligence data kits from Data 360 in your Salesforce org.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e5ba49b4928180dccfeec4e65806fc125de1a60eb75621fcf9c3041f6442b2f
title: Set Up Education Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_edu_intelligence.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_edu_intelligence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70c18c7a8a4b586a5a63279cbae3c0229d10efbc4fa8b2ca8703de7bd6b64655
description: To access dashboards, visualizations, metrics, and the Education Cloud Semantic Data Model (SDM), install Education Intelligence.
products:
  - Education
release: "264"
---
# Set Up Education Intelligence

To access dashboards, visualizations, metrics, and the Education Cloud Semantic Data Model (SDM), install Education Intelligence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Data 360, and Tableau Next</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d133367e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133367e69 ">To install Education Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133367e69 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Tableau Unmetered Admin or Tableau Next Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

## Prerequisites for the Education Intelligence Installation

Before you install Education Intelligence, complete these steps.

1. [Set up Data 360 for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_cloud_for_education_cloud.htm&release=264.0.0&type=5 "Get your Education Cloud org ready to use Data 360.").
2. [Turn on Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_tableau.htm&type=5&language=en_US).
3. [Turn on Metric Insight Summary](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm&type=5&language=en_US) in Tableau Next Setup.
    
    Only turn on Metric Insight Summary. The TableauFollowMetrics permission set isn’t a requirement.
4. [Install the C360 semantic model](https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_c360sdm.htm&type=5&language=en_US).
5. [Install the Education Cloud data kit bundle](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_deploy_an_education_data_kit_data_stream.htm&release=264.0.0&type=5 "Deploy an Education data kit data stream to collect data from Education Cloud and store it in Data 360."). For more information on the Education Cloud data kit bundle, see [Education Data Kit](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_data_kit.htm&release=264.0.0&type=5 "Populate your Data 360 implementation with the Education data kit. The data kit packages Data 360 components, such as data streams and calculated insights, and helps you deploy the components in your org. Use the components to import learner data into Data 360, fuel actionable insights, and power custom applications across the learner lifecycle.").

## Install Education Intelligence

1. From Setup, find and select **Templated Apps**.
2. Click **Templates**.
3. Find **Education Intelligence**, and from the **Action** dropdown, click **Create App**.
4. Select the data space that you deploy your Education Cloud data streams to. See [Deploy an Education Data Kit Data Stream](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_deploy_an_education_data_kit_data_stream.htm&release=264.0.0&type=5 "Deploy an Education data kit data stream to collect data from Education Cloud and store it in Data 360.").
    
    Make sure that you [associate this data space with the Education Cloud Full Access permission set](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&type=5&language=en_US).
5. Click **Next**.
6. To rename the app, enter an app name.
7. Click **Create**.
8. On the Monitor page in the App Hub, track the installation progress. If anything fails, find error details on this page.
9. To get updates to Education Intelligence, update the app.
    1. From Setup, find and select **App Hub**.
    2. Find Education Intelligence, and from the **Action** dropdown, click **Update**.
    3. Complete the update by using the guided setup.
10. If you’ve updated the app or if your previous update attempt failed, reconfigure the app or create another version.
    
    To reconfigure the app, from the **Action** dropdown in Education Intelligence, click **Reconfigure**. To create another version of the app, click **Create as New**. Then complete the update by using the guided setup.

Now, you can access the Tableau Next components and the Education Cloud SDM in the Education Intelligence app. From the App Launcher, find and select **Tableau Next**, and then from the search bar, find and select **Education Intelligence**.

To make sure that the insights come from the correct data streams, deploy the related data stream bundles. See [Education Intelligence Considerations and Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ec_edu_intelligence_considerations_requirements.htm&release=264.0.0&type=5 "Use the information in this section to make sure that you set up your org correctly for the installation. To support your installation and visualizations, review the requirements for your org data, Data 360, and Tableau Next.").
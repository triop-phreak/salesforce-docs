---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f26b6449508da904f3511a7a133db702fd153a2b6beca7a4bca0f2b8be77f0d5
title: Create a Semantic Data Model for Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_sdm_for_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_sdm_for_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aba0fe06d609969e968c5ffd7c65272a542c18611b2680fa773a08e488884baf
description: Add a semantic data layer to your Education Cloud org. This semantic layer organizes your data into a single, reusable model that calculates metrics consistently across Tableau Next components, agents, and Marketing Cloud Growth campaigns. The Education Cloud semantic data model (SDM) is available in a data kit and with your Tableau Next for Education app.
products:
  - Education
release: "264"
---
# Create a Semantic Data Model for Education Cloud

Add a semantic data layer to your Education Cloud org. This semantic layer organizes your data into a single, reusable model that calculates metrics consistently across Tableau Next components, agents, and Marketing Cloud Growth campaigns. The Education Cloud semantic data model (SDM) is available in a data kit and with your Tableau Next for Education app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123466e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123466e76 ">To create a semantic data model from the Education Cloud data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123466e76 ">
              <p>Education Cloud Full Access</p>
              <p>AND </p>
              <p style="margin-bottom:0;">Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start:

- [Turn on Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_education_cloud.htm&release=264.0.0&type=5 "Turn on Education Cloud to support the entire learner experience, including managing applications, scheduling, courses, and facilities.")
- [Set Up Data 360](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_cloud_for_education_cloud.htm&release=264.0.0&type=5 "Get your Education Cloud org ready to use Data 360.")
- [Install the C360 semantic model](https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_c360sdm.htm&type=5&language=en_US)
- [Deploy an Education data kit data stream](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_deploy_an_education_data_kit_data_stream.htm&release=264.0.0&type=5 "Deploy an Education data kit data stream to collect data from Education Cloud and store it in Data 360.")

The semantic data model contains semantic data objects that interpret data model objects. It forms a layer that gathers all of your Education Cloud data into a unified, comprehensive structure and interprets data points consistently across the platform. This layer of data improves the reliability of Tableau Next reports and dashboards, strengthens the intelligence of AI agent interactions, and powers targeted campaigns in Marketing Cloud Growth, helping teams analyze performance, generate data, and make decisions with confidence.

1. From the App Launcher, search and select **Data Cloud**.
2. Select the **Semantic Layer** tab, and then click **New Model**.
3. In the guided setup, click **Create from Data Kit**.
4. From the list of packages, click **Education Cloud**.
5. Make sure that **sfm\_Education\_Cloud\_SDM** is selected, and then click **Next**.
6. Click **Create**.

To make sure that your semantic model is up-to-date with each release, repeat these steps to create a new Education Cloud SDM. To distinguish the current SDM from previous ones, give the current SDM a distinctive name or delete previous versions.

SEE ALSO

- [Set Up Education Intelligence](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_edu_intelligence.htm&release=264.0.0&type=5 "To access dashboards, visualizations, metrics, and the Education Cloud Semantic Data Model (SDM), install Education Intelligence.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53239edc70f25207e76beb39f937c1d019d33d0f55f4a915b2ceb7a09f567dd6
title: Enable Calculated Insights for the Education Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_data_cloud_for_education_enable_calculated_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_enable_calculated_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d39e408764074cdd8e02b90ade41de227b94e4d1ece287931db6c65070f1ae68
description: To use the calculated insights that come with the Education data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.
products:
  - Education
release: "264"
---
# Enable Calculated Insights for the Education Data Kit

To use the calculated insights that come with the Education data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and <span>Data 360</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162449e79">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d162449e82">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162449e79 ">To enable calculated insights:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d162449e82 ">
              <p>Education Cloud Full Access</p>
              <p>and</p>
              <p style="margin-bottom:0;"><span>Data 360</span> Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you [deploy an education data kit data stream](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_deploy_an_education_data_kit_data_stream.htm&release=264.0.0&type=5 "Deploy an Education data kit data stream to collect data from Education Cloud and store it in Data 360.").

1. In Data Cloud, click the **Calculated Insights** tab.
2. Click **New**.
3. Click **Create from a Data Kit**, then click **Next**.
4. Select a calculated insight available in the Education data kit.
5. Click **Next**.
6. Click **Check Syntax**.
7. Click **Activate**.
8. In Schedule, select a time frame to publish the calculated insight.
9. Click **Enable**.
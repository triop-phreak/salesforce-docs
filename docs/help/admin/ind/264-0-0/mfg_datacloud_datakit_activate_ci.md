---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbfa4d5964d97a192ed2e317ee7d29a4e6b3313d0810d0594dafa149c4ed835
title: Activate Calculated Insights from the Manufacturing Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datakit_activate_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_activate_ci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267e75b168eda105608c1a7855603296a624b04ecc5fcd531f99af1ef9a1bc7c
description: To use the calculated insights that come with the Manufacturing data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.
products:
  - Manufacturing
release: "264"
---
# Activate Calculated Insights from the Manufacturing Data Kit

To use the calculated insights that come with the Manufacturing data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82866e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82866e75 ">To use <span>Data 360</span> for Manufacturing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82866e75 ">
              <p>Salesforce org: Manufacturing Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click the **Calculated Insights** tab.
2. Click **New**.
3. Click **Create from a Data Kit**, then click **Next**.
4. Select a calculated insight available in the Manufacturing data kit.
5. Click **Next**.
6. Click **Check Syntax**.
7. Click **Activate**.
8. In Schedule, select a time frame to publish the calculated insight.
9. Click **Enable**.
10. Complete the steps for [all the calculated insights in the Manufacturing data kit](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_calculated_insights_parent.htm&release=264.0.0&type=5 "Calculated insights are metrics created by using complex calculations that aggregate data based on numerous factors. The Manufacturing data kit contains predefined calculated insights that help sales and service managers analyze data related to asset revenue, customer revenue, and customer cases. Sales and service managers can use these calculated insights to elevate service operations, focus on high revenue-generating assets, and optimize scheduled maintenance of assets. The insights are created based on the digital state in Data 360 and are automatically recalculated when the base data changes.").
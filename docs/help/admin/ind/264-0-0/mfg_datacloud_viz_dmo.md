---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a65995acf6d8a518ba146414e2cc5602840623964094d3edb224c6a3f2e98c23
title: View Metrics from Data Model Objects on an Asset Page in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c80fbe4e11b24553aa475e653c558dd3f2626f159477126b25c23bbe835adf2
description: Sales and service managers at Weltschmarz Distributors can track key metrics from the Asset Telematics Event data model object on an Asset record page in the Manufacturing app.
products:
  - Manufacturing
release: "264"
---
# View Metrics from Data Model Objects on an Asset Page in Manufacturing Cloud

Sales and service managers at Weltschmarz Distributors can track key metrics from the Asset Telematics Event data model object on an Asset record page in the Manufacturing app.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8696e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8696e72 ">To use <span>Data 360</span> for Manufacturing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8696e72 ">
              <p>Salesforce org: Manufacturing Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

An admin at Weltschmarz Distributors wants to surface metrics on different aspects of an asset’s performance: output power, ambient temperature, asset temperature, and asset health status. The admin also wants to show a line chart that traces the total usage of the asset over time.

To help sales and service managers view these metrics and the line chart, the admin must add the DataCloudVisualizationParentCard to the asset record page, and specify the card properties.

1. From the App Launcher, find and select **Manufacturing**.
2. Open an Asset record page.
3. Click **Setup**, and then click **Edit Page**
4. Drag the **Flexcard** component to the page layout.
5. On the Component Properties panel, for Flexcard Name, enter DataCloudVisualizationParentCard.
6. For Visualization Source, enter ssot\_\_AssetTelematicsEvent\_\_dlm.
7. For Time Filter Source Field, enter ssot\_\_TriggeredDateTime\_\_c.
8. Specify the properties of the first metric.
    1. For Metric 1 Display Name, enter Output Power.
    2. For Metric 1 Source Field, enter ssot\_\_OutputPowerNumber\_\_c.
    3. For Metric 1 Unit of Measure, enter ssot\_\_OutputPowerUOMId\_\_c.
    4. For Metric 1 Aggregation Type, enter Latest.
    5. For Metric 1 Section Name, enter Overview.
9. Specify the properties of the second metric.
    1. For Metric 2 Display Name, enter Ambient Temperature.
    2. For Metric 2 Source Field, enter ssot\_\_AmbientTemperatureNumber\_\_c.
    3. For Metric 2 Unit of Measure, enter ssot\_\_AmbientTemperatureUOMId\_\_c.
    4. For Metric 2 Aggregation Type, enter Max.
    5. For Metric 2 Section Name, enter Overview.
10. Specify the properties of the third metric.
    1. For Metric 3 Display Name, enter Asset Temperature.
    2. For Metric 3 Source Field, enter ssot\_\_AssetTemperatureNumber\_\_c.
    3. For Metric 3 Unit of Measure, enter ssot\_\_AssetTemperatureUOMId\_\_c.
    4. For Metric 3 Aggregation Type, enter Max.
    5. For Metric 3 Section Name, enter Overview.
11. Specify the properties of the fourth metric.
    1. For Metric 4 Display Name, enter Asset Health Status.
    2. For Metric 4 Source Field, enter ssot\_\_AssetHealthStatus\_\_c.
    3. For Metric 4 Aggregation Type, enter Latest.
    4. For Metric 4 Section Name, enter Overview.
12. Specify the properties of the line chart.
    1. For X-Axis Display Name, enter Total Usage.
    2. For X-Axis Source Field, enter ssot\_\_TotalUsageNumber\_\_c.
    3. For X-Axis Unit of Measure, enter ssot\_\_TotalUsageUoM\_\_c.
    4. For Y-Axis Display Name, enter Time.
    5. For Y-Axis Source Field, enter Time\_\_c.
    6. For Y-Axis Unit of Measure, enter Time\_UOM\_\_c.
    7. For Add Line Chart to Section, enter Overview.
13. For Default Duration, enter 30 Days
14. Save your changes.

Sales and service managers can view the metrics and line chart for an asset on the asset record page. They can use the Duration field to filter the duration of the data that’s shown.